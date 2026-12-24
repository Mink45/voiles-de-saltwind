#!/usr/bin/env python3
"""Fabrique les voix anglaises préenregistrées du jeu (voix/ile1..8.bin + voix/index.json).

Moteur : Kokoro 82M (Apache 2.0) ; phonèmes : misaki (lexique britannique) ; contrôle : Parakeet + Whisper.
Outils et poids hors du dépôt, dans $VOIX_TTS. Relancer : --help. Incrémental : cache par phonèmes+voix+réglages.

Particularité : la durée de chaque phonème est imposée au modèle (graphe ONNX retouché). On ralentit ainsi la
parole sans allonger les silences, et on sait où couper : seul, un mot court reçoit sinon un « uh » parasite
devant (« uh-sheep ») et derrière (« sheep-uh »).
"""
import argparse, hashlib, json, os, re, subprocess, sys, time
from functools import lru_cache
import numpy as np

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TTS = os.environ.get("VOIX_TTS", os.path.expanduser("~/.cache/voix-saltwind"))
POIDS, ASR, CACHE = (os.path.join(TTS, d) for d in ("poids", "asr", "cache"))
SR, TRAME = 24000, 600          # une trame du modèle = 25 ms
AVANCE = 3                      # le son réel précède de ~3 trames les bornes calculées
VERSION = "1"                   # à changer si la synthèse change (vide le cache de fait)

# ───────────── Voix : mélange de styles Kokoro, hauteur (1 = telle quelle), lenteur des phonèmes ─────────────
NEUTRE = ({"bf_emma": 1}, 1.0, 1.10)
VOIX = {
    "hero":   NEUTRE,                                          # la joueuse = voix neutre du jeu
    "pip":    ({"bm_fable": 1}, 1.07, 1.08),
    "tess":   ({"bf_lily": 1}, 1.04, 1.08),
    "moss":   ({"bm_george": 1}, 0.90, 1.22),
    "juno":   ({"af_bella": 1}, 1.0, 1.10),                    # américaine
    "rook":   ({"bm_daniel": .5, "bm_fable": .5}, 1.0, 1.10),
    "odette": ({"bf_isabella": 1}, 0.98, 1.16),
    "bolt":   ({"am_fenrir": 1}, 0.97, 1.10),                  # américain
    "nana":   ({"bf_alice": .6, "bf_emma": .4}, 0.90, 1.14),
    "muffle": ({"bm_lewis": 1}, 0.93, 1.10),
    "shush":  ({"bf_alice": 1}, 0.97, 1.12),
    "blank":  ({"bm_daniel": 1}, 0.97, 1.12),
    "zip":    ({"bf_isabella": .5, "bf_lily": .5}, 0.94, 1.12),
    "cork":   ({"bm_george": .5, "bm_lewis": .5}, 0.88, 1.08),
    "mute":   ({"bm_daniel": .5, "am_michael": .5}, 0.92, 1.08),
    "murk":   ({"bf_isabella": .6, "af_heart": .4}, 0.95, 1.16),
    "hush":   ({"bm_george": 1}, 0.96, 1.14),
    "olive":  ({"bf_isabella": .5, "bf_alice": .5}, 1.03, 1.08),
    "gus":    ({"bm_lewis": 1}, 1.0, 1.14),
    "bella":  ({"bf_emma": .5, "bf_isabella": .5}, 1.05, 1.12),
    "kiko":   ({"bf_lily": .6, "af_heart": .4}, 1.09, 1.08),
    "marge":  ({"bf_emma": .5, "bf_alice": .5}, 0.94, 1.10),
    "felix":  ({"bm_fable": .5, "bm_george": .5}, 1.04, 1.10),
    "sam":    ({"af_heart": .5, "bf_emma": .5}, 1.0, 1.10),
    "iris":   ({"bf_lily": .5, "bf_emma": .5}, 0.97, 1.12),
}
AMERICAINS = {"juno", "bolt"}   # phonèmes américains pour ces voix-là

# ───────────── Corrections de prononciation (phonèmes misaki : A=eɪ I=aɪ W=aʊ Y=ɔɪ Q=əʊ, O=oʊ américain) ─────────────
# Mot isolé (texte entier exact) : sens voulu par le jeu, forme accentuée.
SEULS = {
    "close": "klˈQz", "and": "ˈand", "but": "bˈʌt", "or": "ˈɔː", "so": "sˈQ", "with": "wˈɪð", "near": "nˈɪə",
    "get up": "ɡˈɛt ˈʌp", "get dressed": "ɡˈɛt dɹˈɛst", "wake up": "wˈAk ˈʌp", "stand up": "stˈand ˈʌp",
    "sit down": "sˈɪt dˈWn", "have a shower": "hˈav ɐ ʃˈWə", "go to school": "ɡˈQ tə skˈuːl",
    "go home": "ɡˈQ hˈQm", "go to bed": "ɡˈQ tə bˈɛd", "straight on": "stɹˈAt ˈɒn", "on foot": "ɒn fˈʊt",
    "half past": "hˈɑːf pˈɑːst", "quarter to": "kwˈɔːtə tˈuː", "look for": "lˈʊk fˈɔː",
    "hotel": "hQtˈɛl", "read": "ɹˈiːd", "live": "lˈɪv", "wind": "wˈɪnd", "tear": "tˈɪə", "use": "jˈuːz",
    "minute": "mˈɪnɪt",
}
# Dans une phrase : (motif sur le texte, mot, phonèmes). read/live/… au bon sens quand misaki se trompe.
EN_CONTEXTE = [
    (r"\bI read in the evening", "read", "ɹˈiːd"),
    (r"\bclockmaker live\b", "live", "lˈɪv"),
]
# Interjections et mots toujours mal lus.
PARTOUT = {
    "shh": "ʃʃʃ", "shhh": "ʃʃʃʃ", "psst": "psst", "tss": "tsˈss", "mmmf": "mˈʌmf", "mmf": "mˈʌmf", "mmm": "mˈmm",
    "hmm": "hˈʌm", "zzzip": "zzzˈɪp", "drrrring": "dɹɹˈɪŋ", "baa": "bˈɑː",
    "laughing": "lˈɑːfɪŋ", "maybe": "mˈAbi", "odette": "Qdˈɛt",
}



# ───────────── Phonèmes ─────────────
@lru_cache(None)
def _g2p(brit):
    from misaki import en, espeak
    return en.G2P(trf=False, british=brit, fallback=espeak.EspeakFallback(british=brit))


def phonemes(texte, genre="phrase", brit=True):
    if genre == "mot" and texte in SEULS:
        return SEULS[texte]
    t = texte.replace("“", '"').replace("”", '"').replace("’", "'").replace("…", "...").replace("?!", "?").replace('"', "")
    t = re.sub(r"(^|\s)'(\w+)'", r"\1\2", t)          # guillemets simples autour d'un mot
    t = re.sub(r"^\.+\s*", "", t)
    _, jetons = _g2p(brit)(t)
    for j in jetons:
        c = PARTOUT.get(j.text.lower())
        if c: j.phonemes = c
        for motif, mot, ph in EN_CONTEXTE:
            if j.text.lower() == mot and re.search(motif, t): j.phonemes = ph
    ph = "".join((j.phonemes or "") + j.whitespace for j in jetons).strip()
    ph = ph.replace("əː", "ɜː").replace("...", "…")
    if genre == "mot" and not re.search("[ˈ]", ph):
        ph = re.sub("([AIOQWYaɑɒɔəɛɜɪʊʌiu])", r"ˈ\1", ph.replace("ˌ", ""), count=1)
    return ph


# ───────────── Synthèse ─────────────
PILOTE = os.path.join(POIDS, "kokoro-pilote.onnx")


def prepare_modele():
    """Ajoute au graphe deux entrées (mult, plus) qui remplacent les durées calculées par le modèle."""
    if os.path.exists(PILOTE): return
    import onnx
    from onnx import helper, TensorProto
    m = onnx.load(os.path.join(POIDS, "kokoro-v1.0.onnx")); g = m.graph; c = "/encoder/Clip_output_0"
    k = next(i for i, n in enumerate(g.node) if c in n.output)
    g.node[k].output[0] = "duree_brute"
    g.node.insert(k + 1, helper.make_node("Mul", ["duree_brute", "mult"], ["duree_m"]))
    g.node.insert(k + 2, helper.make_node("Add", ["duree_m", "plus"], [c]))
    for n in ("mult", "plus"): g.input.append(helper.make_tensor_value_info(n, TensorProto.FLOAT, [None]))
    g.output.append(helper.make_tensor_value_info("duree_brute", TensorProto.FLOAT, None))
    onnx.save(m, PILOTE + ".tmp"); os.replace(PILOTE + ".tmp", PILOTE)


FILS = 1


@lru_cache(None)
def _moteur():
    import onnxruntime as rt
    from kokoro_onnx.config import DEFAULT_VOCAB
    o = rt.SessionOptions(); o.intra_op_num_threads = FILS; o.log_severity_level = 3
    return rt.InferenceSession(PILOTE, o, providers=["CPUExecutionProvider"]), \
        np.load(os.path.join(POIDS, "voices-v1.0.bin")), DEFAULT_VOCAB


OCCLUSIVES, FRICATIVES, VOYELLES = set("ptkbdɡʔ"), set("fvszʃʒθðʧʤh"), set("AIOQWYaɑɒɔəɛɜɪʊʌiuɐᵊæᵻ")


def synthese(ph, melange, lenteur=1.1, debut=10, suffixe=".", rang=None, voy=None, rab=0.0, net=False, large=0.0):
    """Son brut coupé au plus près de la parole (sans marge). `debut` = trames de silence initial."""
    S, V, voc = _moteur()
    if ph[-1] not in ".!?…": ph += suffixe
    k = [c for c in ph if c in voc]; t = [voc[c] for c in k]; n = len(t) + 2
    assert len(t) <= 508, "phrase trop longue"
    style = sum(p * V[v][(rang or len(t)) - 1] for v, p in melange.items()).astype(np.float32)
    f = {"tokens": [[0, *t, 0]], "style": style, "speed": np.array([1.0], np.float32),
         "mult": np.ones(n, np.float32), "plus": np.zeros(n, np.float32)}
    d = S.run(["duree_brute"], f)[0].ravel()
    # on étire surtout les voyelles et les sons tenus, peu les occlusives
    e = np.array([1 + (lenteur - 1) * (.3 if c in OCCLUSIVES else (voy or 1) if c in VOYELLES or c in "ːˈˌ" else 1) for c in k])
    w = np.maximum(1, np.diff(np.r_[0, np.round(np.cumsum(d[1:-1] * e))]))
    w = np.r_[debut, w, max(d[-1], 2)].astype(np.float32)
    f["mult"][:] = 0; f["plus"] = w
    a = S.run(["audio"], f)[0].ravel().astype(np.float64)
    b = np.r_[0, np.cumsum(w)] * TRAME                       # b[i+1] = début nominal du phonème i
    lettres = [i for i, c in enumerate(k) if c not in " .,!?…;:—\"ˈˌː"]
    i0, i1 = lettres[0], lettres[-1]
    p, q = k[i0], k[i1]
    # attaque : juste avant le premier phonème réel (les fricatives partent plus tôt)
    x0 = b[i0 + 1] if k[0] not in "ˈˌ" else b[1]
    x0 -= ((.115 if p in FRICATIVES else .085) + large) * SR
    # chute : après le relâchement de la dernière consonne, avant la voyelle parasite
    fin = i1
    while fin + 1 < len(k) and k[fin + 1] == "ː": fin += 1
    # (mesuré sur spectrogrammes : une consonne finale est finie ~20-50 ms après le DÉBUT de sa borne nominale)
    c1 = b[i1 + 1]
    if q in OCCLUSIVES: x1 = c1 + (.055 if q in "tk" else .04) * SR; fondu = .035
    elif q in VOYELLES and net: x1 = b[fin + 1] + .05 * SR; fondu = .06      # mot isolé : sinon un souffle s'entend « s »
    elif q in VOYELLES: x1 = b[fin + 2] + .02 * SR; fondu = .09
    elif q in "lmnŋɹ": x1 = c1 + .035 * SR; fondu = .05
    else: x1 = c1 + .02 * SR; fondu = .04
    x1 += rab * SR
    x0, x1 = int(max(0, x0)), int(min(len(a), x1))
    a = a[x0:x1].copy(); m = min(int(fondu * SR), len(a) // 3); u = min(int(.012 * SR), len(a) // 4)
    a[:u] *= np.linspace(0, 1, u) ** 2; a[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2
    return a


# ───────────── Finition ─────────────
def hauteur(a, f):
    if f == 1: return a
    from scipy.signal import resample_poly
    from fractions import Fraction
    r = Fraction(1 / f).limit_denominator(60)
    return resample_poly(a, r.numerator, r.denominator)


def finition(a, avant=.03, apres=.12):
    """Silences coupés, volume ramené à -16 LUFS (pic sous -1,5 dB), marges ajoutées.
    `avant` vaut 30 ms car le mp3 ajoute lui-même ~40 ms de retard au décodage."""
    import pyloudnorm
    a = a - a.mean(); env = np.sqrt(np.convolve(a ** 2, np.ones(240) / 240, "same"))
    fort = np.flatnonzero(env > env.max() * .008)            # -42 dB
    a = a[fort[0]:fort[-1] + 1]
    r = a
    while len(r) < SR: r = np.r_[r, a]                       # mesure stable même pour un mot de 0,3 s
    niveau = pyloudnorm.Meter(SR).integrated_loudness(r)
    a = a * 10 ** ((-16 - niveau) / 20)
    plafond = 10 ** (-2.2 / 20); seuil = plafond * .6         # limiteur doux
    x = np.abs(a); y = np.where(x > seuil, seuil + (plafond - seuil) * np.tanh((x - seuil) / (plafond - seuil)), x)
    a = np.sign(a) * y
    return np.r_[np.zeros(int(avant * SR)), a, np.zeros(int(apres * SR))].astype(np.float32)


def mp3(a, debit):
    r = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-map_metadata", "-1",
                        "-c:a", "libmp3lame", "-b:a", f"{debit}k", "-write_xing", "0", "-id3v2_version", "0", "-f", "mp3", "-"],
                       input=a.tobytes(), capture_output=True)
    if r.returncode: raise RuntimeError(r.stderr.decode())
    return r.stdout


def demp3(b):
    r = subprocess.run(["ffmpeg", "-v", "error", "-f", "mp3", "-i", "-", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"], input=b, capture_output=True)
    if r.returncode or r.stderr: raise RuntimeError(r.stderr.decode())
    return np.frombuffer(r.stdout, np.float32)


def baisse(data, pas):
    """Baisse le volume d'un mp3 de pas x 1,5 dB sans le réencoder (champ global_gain de chaque trame, MPEG-2 mono)."""
    b = bytearray(data); i = 0
    while i + 4 <= len(b):
        assert b[i] == 0xFF and b[i + 1] & 0xFE == 0xF2 and b[i + 3] >> 6 == 3, "trame mp3 inattendue"
        debit = (0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160)[b[i + 2] >> 4]
        taille = 72 * debit * 1000 // SR + (b[i + 2] >> 1 & 1)
        o = i + 4 + (0 if b[i + 1] & 1 else 2) + 3            # gain : bits 30 à 37 des informations annexes
        v = int.from_bytes(b[o:o + 2], "big"); g = v >> 2 & 0xFF
        v = v & ~(0xFF << 2) | max(0, g - pas) << 2; b[o:o + 2] = v.to_bytes(2, "big"); i += taille
    return bytes(b)


def borne_pic(c):
    """L'encodage fait parfois dépasser le pic voulu : on le ramène sous -1,5 dB, une fois pour toutes, dans le cache."""
    v = json.load(open(c + ".json"))
    if "pic" in v: return
    d = open(c + ".mp3", "rb").read(); pic = float(np.abs(demp3(d)).max()); pas = int(np.ceil((20 * np.log10(max(pic, 1e-6)) + 1.5) / 1.5))
    if pas > 0:
        d = baisse(d, pas); pic = float(np.abs(demp3(d)).max()); open(c + ".mp3", "wb").write(d)
    v["pic"] = round(pic, 3); json.dump(v, open(c + ".json", "w"), ensure_ascii=False)


# ───────────── Contrôle par reconnaissance vocale ─────────────
@lru_cache(None)
def _asr(nom):
    import sherpa_onnx
    d = os.path.join(ASR, nom, nom)
    if "whisper" in nom:
        return sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d + "/small.en-encoder.int8.onnx", decoder=d + "/small.en-decoder.int8.onnx",
                                                          tokens=d + "/small.en-tokens.txt", num_threads=FILS, language="en", task="transcribe")
    return sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d + "/encoder.int8.onnx", decoder=d + "/decoder.int8.onnx", joiner=d + "/joiner.int8.onnx",
                                                         tokens=d + "/tokens.txt", num_threads=FILS, model_type="nemo_transducer")


def ecoute(a, nom):
    from scipy.signal import resample_poly
    R = _asr(nom); s = R.create_stream()
    s.accept_waveform(16000, resample_poly(np.r_[np.zeros(9600), a, np.zeros(9600)], 2, 3).astype(np.float32))
    R.decode_stream(s); return s.result.text.strip()


PARAKEET, WHISPER = "sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8", "sherpa-onnx-whisper-small.en"


def squelette(ph):
    """Phonèmes simplifiés pour comparer sans tenir compte de l'accent tonique ni des voyelles faibles."""
    ph = re.sub(r"[^\w]|[ːˈˌ_]", "", ph)
    return ph.translate(str.maketrans({"ᵊ": "ə", "ɐ": "ə", "ʌ": "ə", "ɹ": "r", "æ": "a", "O": "Q", "ɜ": "ə", "ᵻ": "ɪ", "i": "ɪ", "T": "t"}))


def distance(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a):
        q = [i + 1]
        for j, y in enumerate(b): q.append(min(p[j + 1] + 1, q[j] + 1, p[j] + (x != y)))
        p = q
    return p[-1]


def ecart(a, ph, brit=True):
    """[(texte entendu, écart en phonèmes)] ; Whisper n'est consulté que si Parakeet hésite."""
    but = squelette(ph); r = []
    for nom in (PARAKEET, WHISPER):
        t = ecoute(a, nom)
        try: s = squelette(phonemes(re.sub(r"[\[(*<].*?[\])*>]", "", t), brit=brit)) if re.search("[A-Za-z0-9]", t) else ""
        except Exception: s = ""
        # écart total, puis écart sur les bords (premiers et derniers phonèmes : ce sont eux que la coupe peut abîmer)
        r.append((t, distance(s, but), min(distance(s[:k], but[:4]) for k in (3, 4, 5)) + min(distance(s[-k:], but[-3:]) for k in (2, 3, 4))))
        if r[-1][1] == 0: break
    return r


# ───────────── Fabrication d'un son : plusieurs essais, on garde le mieux reconnu ─────────────
ESSAIS_MOT = [dict(lenteur=1.2), dict(lenteur=1.2, suffixe="!"), dict(lenteur=1.35), dict(lenteur=1.2, rab=.03),
              dict(lenteur=1.25, debut=12), dict(lenteur=1.1, rang=16), dict(lenteur=1.4, suffixe="!"), dict(lenteur=1.3, rang=12, rab=.02),
              dict(lenteur=1.2, rab=-.04), dict(lenteur=1.6), dict(lenteur=1.45, rab=-.03, suffixe="!")]
MELANGES_MOT = [{"bf_emma": .7, "bf_isabella": .3}, {"bf_emma": .7, "bf_alice": .3}]     # derniers recours, timbre très proche
# Réglages imposés à quelques mots, choisis en les écoutant dans une phrase (seuls, ils trompent la reconnaissance).
# `voix` et `ph` : autre voix ou autre transcription, quand la voix neutre ne se laisse reconnaître par aucun outil.
CHOIX = {"pear": dict(lenteur=1.2, voix="bm_fable", ph="pˈɛəɹ", rab=.02), "year": dict(lenteur=1.2, voix="bm_fable", ph="jˈɪəɹ", rab=.02),
         "pull": dict(lenteur=1.2, voix="bm_george"), "roof": dict(lenteur=1.3, debut=14, rang=14, voix="bm_george"),
         "arm": dict(lenteur=1.3, debut=14, rang=14, voix="bm_fable"), "hobby": dict(lenteur=1.2, voix="bf_isabella", rab=.03), "close": dict(lenteur=1.2, voix="bf_isabella"), "hair": dict(lenteur=1.6),
         "lorry": dict(lenteur=1.3, rang=14)}
# Les personnages avalent parfois leur premier son : silence initial plus long et coupe plus large.
ESSAIS_REPLIQUE = [dict(debut=14, large=.04), dict(debut=18, large=.05), dict(debut=16, large=.05, k=1.08), dict(debut=12, large=.03),
                   dict(debut=20, large=.06, rang=60), dict(debut=16, large=.05, k=.93), dict(debut=14, large=.04, net=True, rab=.03)]
ESSAIS_PHRASE = [dict(), dict(debut=13), dict(k=1.1), dict(k=.93), dict(rang=60), dict(k=1.15, debut=8), dict(net=True, rab=.03)]


def reglages(son):
    mel, h, l = VOIX[son["qui"]] if son["qui"] else NEUTRE
    brit = son["qui"] not in AMERICAINS
    return phonemes(son["texte"], son["genre"], brit), mel, h, l


def chemin(son):
    ph, mel, h, l = reglages(son)
    sig = [VERSION, son["genre"] == "mot", ph, sorted(mel.items()), h, l]
    if sig[1] and ph.rstrip("ː")[-1] in VOYELLES: sig.append("coupe nette")
    if sig[1] and son["texte"] in CHOIX: sig.append(CHOIX[son["texte"]])
    if son["genre"] == "replique": sig.append("attaque large")
    sig = json.dumps(sig)
    return os.path.join(CACHE, hashlib.sha1(sig.encode()).hexdigest())


def fabrique(son):
    ph, mel, h, l = reglages(son); mot = son["genre"] == "mot"; but = max(1, len(squelette(ph)))
    if mot:
        liste = [(mel, k) for k in ESSAIS_MOT] + [(m, k) for m in MELANGES_MOT for k in ESSAIS_MOT[:3]]
        liste = [(m, {**k, "net": True, "rab": k.get("rab", 0) + (.03 if ph.rstrip("ː")[-1] in VOYELLES else 0)}) for m, k in liste]
        if son["texte"] in CHOIX:
            c = dict(CHOIX[son["texte"]]); v = c.pop("voix", None); ph = c.pop("ph", ph); liste = [({v: 1} if v else mel, {**liste[0][1], **c})]
    else:
        liste = [(mel, {**{x: y for x, y in k.items() if x != "k"}, "lenteur": 1 + (l * k.get("k", 1) - 1)}) for k in (ESSAIS_REPLIQUE if son["genre"] == "replique" else ESSAIS_PHRASE)]
    mieux = None
    for n, (m, k) in enumerate(liste):
        k = {**k, "lenteur": k["lenteur"] * h}                # la baisse de hauteur rallonge le son d'autant
        a = finition(hauteur(synthese(ph, m, **k), h)); duree = len(a) / SR - .15
        e = ecart(a, ph, son["qui"] not in AMERICAINS); bord = 0 if mot else min(x[2] for x in e); d = min(x[1] for x in e)
        cadence = duree / but                                 # secondes par phonème
        note = d + .1 * sum(x[1] for x in e) / len(e) + (0 if .045 < cadence < .45 else 3) + bord + n * .001
        if mieux is None or note < mieux[0]:
            mieux = (note, a, {"ecart": d, "sur": but, "bord": bord, "entendu": [x[0] for x in e], "essai": n, "duree": round(duree, 2),
                               "cadence": round(cadence, 3), "ph": ph})
        if note < (.5 if mot else max(.5, .04 * but)): break
    c = chemin(son); data = mp3(mieux[1], 40 if mot else 32)
    open(c + ".mp3", "wb").write(data)
    json.dump(mieux[2], open(c + ".tmp", "w"), ensure_ascii=False); os.replace(c + ".tmp", c + ".json")


def textes():
    return json.loads(subprocess.run(["node", os.path.join(RACINE, "outils", "textes.js")], capture_output=True, check=True).stdout)


def douteux(son, v):
    return v["ecart"] > 0 if son["genre"] == "mot" else v["ecart"] / v["sur"] > .12 or v.get("bord", 0) > 1


def assemble(sons):
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(4) as ex: list(ex.map(borne_pic, {chemin(s) for s in sons}))
    os.makedirs(os.path.join(RACINE, "voix"), exist_ok=True); index, packs = {}, {}
    for s in sons:
        p = packs.setdefault(s["pack"], bytearray()); d = open(chemin(s) + ".mp3", "rb").read()
        index[s["cle"]] = [s["pack"], len(p), len(d)]; p += d
    for n, p in packs.items(): open(os.path.join(RACINE, "voix", f"ile{n}.bin"), "wb").write(p)
    with open(os.path.join(RACINE, "voix", "index.json"), "w", encoding="utf-8") as f:
        json.dump({"v": 1, "sons": index}, f, ensure_ascii=False, separators=(",", ":"))


def controle(sons):
    """Relit les packs livrés : chaque tranche doit se décoder seule, avec un niveau et une durée normaux."""
    from concurrent.futures import ThreadPoolExecutor
    idx = json.load(open(os.path.join(RACINE, "voix", "index.json"), encoding="utf-8"))["sons"]
    pk = {n: open(os.path.join(RACINE, "voix", f"ile{n}.bin"), "rb").read() for n in {v[0] for v in idx.values()}}
    manque = [s["cle"] for s in sons if s["cle"] not in idx]; perimes = set(idx) - {s["cle"] for s in sons}; pb, total = [], 0.0

    def un(cle):
        n, o, l = idx[cle]
        try: a = demp3(pk[n][o:o + l])
        except Exception as e: return cle, f"indécodable {e}", 0
        pic = float(np.abs(a).max()) if len(a) else 0; d = len(a) / SR
        parole = np.flatnonzero(np.abs(a) > pic * .02) if pic else [0]
        if pic > 10 ** (-1.3 / 20): return cle, f"pic {pic:.2f}", d
        if pic < .25: return cle, f"faible, pic {pic:.2f}", d
        if parole[0] > .2 * SR: return cle, "silence au début", d
        if d < .3 or d > 20: return cle, f"durée {d:.2f}s", d
        return cle, None, d
    with ThreadPoolExecutor(4) as ex:
        for cle, x, d in ex.map(un, idx):
            total += d
            if x: pb.append(f"{cle} : {x}")
    print(f"{len(idx)} sons, {sum(map(len, pk.values())) / 1e6:.2f} Mo, {total / 60:.0f} min ; manquants {len(manque)} ; périmés {len(perimes)} ; anomalies {len(pb)}")
    for x in (manque + sorted(perimes) + pb)[:40]: print("  !", x)


def main():
    global FILS
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--processus", type=int, default=4)
    p.add_argument("--ouvrier", type=int, help=argparse.SUPPRESS)
    p.add_argument("--phonemes", nargs="+", metavar="TEXTE", help="affiche les phonèmes utilisés, sans rien fabriquer")
    p.add_argument("--essai", nargs=2, metavar=("TEXTE", "SORTIE.mp3"), help="fabrique un seul son ; --qui pour un personnage")
    p.add_argument("--qui"); p.add_argument("--controle", action="store_true", help="contrôle seulement les packs livrés")
    p.add_argument("--refaire", nargs="+", metavar="CLE", help="oublie ces clés du cache puis relance")
    o = p.parse_args(); os.makedirs(CACHE, exist_ok=True)
    if o.phonemes:
        for t in o.phonemes: print(t, "→", phonemes(t, "phrase" if t[-1] in ".!?" else "mot", o.qui not in AMERICAINS))
        return
    prepare_modele()
    if o.essai:
        FILS = 4; s = {"cle": o.essai[0], "texte": o.essai[0], "qui": o.qui, "genre": "phrase" if o.essai[0][-1] in ".!?" else "mot"}
        fabrique(s); open(o.essai[1], "wb").write(open(chemin(s) + ".mp3", "rb").read()); print(open(chemin(s) + ".json").read()); return
    sons = textes()
    if o.controle: return controle(sons)
    if o.refaire:
        for s in sons:
            if s["cle"] in o.refaire and os.path.exists(chemin(s) + ".json"): os.remove(chemin(s) + ".json")
    afaire = {chemin(s): s for s in sons if not os.path.exists(chemin(s) + ".json")}
    afaire = [afaire[c] for c in afaire]
    if o.ouvrier is not None:
        for s in afaire:
            v = chemin(s) + ".verrou"
            if os.path.exists(chemin(s) + ".json"): continue
            try: os.close(os.open(v, os.O_CREAT | os.O_EXCL))     # un seul ouvrier par son
            except FileExistsError: continue
            try: fabrique(s)
            except Exception as e: print("ÉCHEC", s["cle"], repr(e), file=sys.stderr, flush=True)
            finally: os.remove(v)
        return
    print(f"{len(sons)} sons, {len(afaire)} à fabriquer", flush=True); t = time.time()
    if afaire:
        for f in os.listdir(CACHE):
            if f.endswith(".verrou"): os.remove(os.path.join(CACHE, f))
        ouv = [subprocess.Popen([sys.executable, os.path.abspath(__file__), "--ouvrier", str(i)], stderr=open(os.path.join(TTS, f"ouvrier{i}.log"), "w"))
               for i in range(min(o.processus, len(afaire)))]
        while any(x.poll() is None for x in ouv):
            time.sleep(5)
            if int(time.time() - t) % 60 < 5:
                print(f"  {sum(os.path.exists(chemin(s) + '.json') for s in afaire)}/{len(afaire)} en {time.time() - t:.0f}s", flush=True)
    rate = [s["cle"] for s in sons if not os.path.exists(chemin(s) + ".json")]
    if rate: sys.exit(f"{len(rate)} sons non fabriqués (voir {TTS}/ouvrier*.log) : {rate[:10]}")
    assemble(sons)
    verdicts = [(s, json.load(open(chemin(s) + ".json"))) for s in sons]
    mal = [(s, v) for s, v in verdicts if douteux(s, v)]
    with open(os.path.join(TTS, "douteux.txt"), "w") as f:
        for s, v in mal: f.write(f"{s['genre']}\t{s['cle']}\t[{v['ph']}]\tentendu : {' / '.join(v['entendu'])}\t{v['ecart']}/{v['sur']}\n")
    print(f"Contrôle vocal : {len(mal)} sons douteux, liste dans {TTS}/douteux.txt")
    controle(sons)


if __name__ == "__main__":
    main()
