"""Telifsiz efekt sesi katmanı üretir (tamamen sentez; örnek ses dosyası kullanılmaz).

Kullanım: python3 araclar/sfx.py reels/<ad>.cue.json /tmp/<ad>-sfx.wav
cue.json: {"duration": 30, "events": [{"t": 1.0, "type": "click", "gain": 1.0}, ...],
           "ambient": [[0, 30]]}
Türler: click (termostat), ignite (kombi ateşleme), flow (borudan su akışı, 1,5 sn),
        hum (pompa uğultusu, 2 sn), drip (damla), whoosh, pop, chime, tick, ding, purr (kedi mırıltısı, 2,6 sn)
"ambient": oda tonu (çok hafif) açık olacak aralıklar.
"""
import json
import sys
import wave

import numpy as np

SR = 44100
RNG = np.random.default_rng(7)


def env(n, a=0.005, r=0.08):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def tone(f, d, vol=0.3, a=0.005, r=0.08, harm=(1,)):
    t = np.arange(int(d * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * h * t) / (i + 1) for i, h in enumerate(harm))
    return vol * s * env(len(t), a, r)


def noise(d, vol=0.1, lp=0.02):
    n = RNG.standard_normal(int(d * SR))
    y = np.zeros_like(n)
    acc = 0.0
    for i, v in enumerate(n):
        acc += lp * (v - acc)
        y[i] = acc
    return vol * y / (np.abs(y).max() + 1e-9)


def sound(kind):
    if kind == "click":
        return tone(2400, 0.025, 0.22, 0.001, 0.02) + noise(0.025, 0.06, 0.6)
    if kind == "tick":
        return tone(3200, 0.03, 0.15, 0.001, 0.025)
    if kind == "ignite":
        n = noise(0.9, 0.22, 0.08)
        return n * np.linspace(0.2, 1, len(n)) ** 2 * env(len(n), 0.01, 0.35)
    if kind == "flow":
        n = noise(1.5, 0.12, 0.05)
        t = np.arange(len(n)) / SR
        return n * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t)) * env(len(n), 0.25, 0.4)
    if kind == "hum":
        return tone(98, 2.0, 0.09, 0.3, 0.5, (1, 2, 3))
    if kind == "drip":
        d = 0.12
        t = np.arange(int(d * SR)) / SR
        f = 900 + 1400 * t / d
        return 0.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.08)
    if kind == "whoosh":
        n = noise(0.6, 0.22, 0.15)
        return n * np.hanning(len(n))
    if kind == "pop":
        a = tone(600, 0.08, 0.2, 0.001, 0.07)
        b = tone(900, 0.05, 0.1, 0.001, 0.04)
        a[: len(b)] += b
        return a
    if kind == "chime":
        return sum(tone(f, 1.8, 0.07, 0.04, 1.4) for f in (523.25, 659.25, 783.99, 1046.5))
    if kind == "purr":
        n = noise(2.6, 0.5, 0.05)
        t = np.arange(len(n)) / SR
        nefes = 0.55 + 0.45 * np.sin(2 * np.pi * 0.75 * t - 1.2)
        return n * (0.5 + 0.5 * np.sin(2 * np.pi * 25 * t)) ** 2 * nefes * env(len(n), 0.3, 0.5)
    if kind == "ding":
        return tone(1318.5, 0.6, 0.12, 0.002, 0.5, (1, 2))
    raise ValueError(kind)


def main(cue_path, out):
    cue = json.load(open(cue_path, encoding="utf-8"))
    N = int(cue["duration"] * SR)
    mix = np.zeros(N)
    room = noise(cue["duration"], 0.02, 0.01)
    mask = np.zeros(N)
    for a, b in cue.get("ambient", []):
        ia, ib = int(a * SR), min(N, int(b * SR))
        fade = int(0.3 * SR)
        mask[ia:ib] = 1
        mask[ia:ia + fade] = np.linspace(0, 1, min(fade, ib - ia))
        mask[max(ib - fade, ia):ib] *= np.linspace(1, 0, ib - max(ib - fade, ia))
    mix += room * mask
    for ev in cue["events"]:
        s = sound(ev["type"]) * ev.get("gain", 1.0)
        i = int(ev["t"] * SR)
        j = min(N, i + len(s))
        mix[i:j] += s[: j - i]
    mix = mix / max(1.0, np.abs(mix).max() / 0.9)
    st = np.stack([mix, mix], 1)
    with wave.open(out, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype("<i2").tobytes())
    print(out)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
