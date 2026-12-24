"""Draws the MingdaOS farm wallpapers (480x270 pixel art). Needs Pillow.

Usage: python3 scripts/generate-wallpapers.py   -> public/wallpaper-farm-*.png
"""
import math
import random
from pathlib import Path

from PIL import Image

W, H = 480, 270
OUT = Path(__file__).resolve().parent.parent / "public"
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]

SCENES = {
    "day": dict(
        sky=["#5fb0cf", "#7cc3d6", "#9dd3d9", "#c2e2d6", "#e6eecb"],
        orb="#fff3b8", halo="#d9ecd0", cloud=("#fffbe6", "#d5e6dc"),
        mount=("#7fa9b5", "#97bcc0"), far=("#7fb07a", "#6b9d6c"), mid=("#6aa550", "#5a9446"),
        ground=("#79b34d", "#659f42", "#91c75c"), leaf=("#3c7040", "#4f8c46", "#73ad50"),
        soil=("#8a5a36", "#6f4529"), path=("#dcb878", "#c39a5c"), water=("#4f9fbe", "#8fd0d8"),
        wall=("#f0d6a0", "#d6b27a"), roof=("#b84c3e", "#93352f"), glass="#6fb2c4"),
    "sunset": dict(
        sky=["#5d4a7c", "#96557f", "#d36f6d", "#f0995c", "#fbcb74"],
        orb="#fff0b0", halo="#fbd98a", cloud=("#f7b48a", "#c9707a"),
        mount=("#7d4f78", "#955c7b"), far=("#80586a", "#704c60"), mid=("#7a6a48", "#6a5c41"),
        ground=("#93803f", "#7c6b38", "#b39a4b"), leaf=("#7a3f30", "#b05f32", "#dc8d3c"),
        soil=("#744330", "#5b3327"), path=("#dba766", "#bb834d"), water=("#a4637a", "#f3b374"),
        wall=("#ecc083", "#c48f5f"), roof=("#9c3f3d", "#7a2d33"), glass="#ffe08a"),
    "night": dict(
        sky=["#141a38", "#1b2448", "#243158", "#314267", "#435878"],
        orb="#f7efcc", halo="#3c4d70", cloud=("#3d4f73", "#303f63"),
        mount=("#25355a", "#2d3f65"), far=("#223c4c", "#1d3443"), mid=("#234846", "#1e3e3e"),
        ground=("#2b5548", "#24483f", "#376753"), leaf=("#16302f", "#1f423a", "#2d5a48"),
        soil=("#3b2f3a", "#2e2531"), path=("#6b6560", "#57524f"), water=("#2b4a70", "#7f9dbb"),
        wall=("#8a7a72", "#6c5f5e"), roof=("#5b3444", "#472838"), glass="#ffcf66"),
    "snow": dict(
        sky=["#8aa5bb", "#a1b8c9", "#b9ccd6", "#d1dee1", "#e8ece6"],
        orb="#fbf6e2", halo="#dfe7e6", cloud=("#f4f6f2", "#cfdbe0"),
        mount=("#9bb0c0", "#b2c4cf"), far=("#c3d2d8", "#aabfc8"), mid=("#dbe5e6", "#c7d6db"),
        ground=("#eef2ee", "#d5e0e3", "#ffffff"), leaf=("#4c6f6a", "#6b8f86", "#f2f6f3"),
        soil=("#a89a92", "#8d8079"), path=("#d2c3ac", "#bdac95"), water=("#9cc3d3", "#d9ecf0"),
        wall=("#dfc394", "#bd9b6e"), roof=("#f4f6f2", "#cbd8dd"), glass="#ffd57a"),
}


def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def draw(name, c):
    rnd = random.Random(7)
    im = Image.new("RGB", (W, H))
    px = im.load()

    def dot(x, y, col):
        if 0 <= x < W and 0 <= y < H:
            px[int(x), int(y)] = rgb(col)

    def rect(x0, y0, x1, y1, col):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                dot(x, y, col)

    def disc(cx, cy, r, col, ry=None):
        ry = ry or r
        for y in range(-ry, ry + 1):
            for x in range(-r, r + 1):
                if (x / (r + .4)) ** 2 + (y / (ry + .4)) ** 2 <= 1:
                    dot(cx + x, cy + y, col)

    # Sky: dithered bands
    for y in range(180):
        t = y / 150 * (len(c["sky"]) - 1)
        i = min(int(t), len(c["sky"]) - 2)
        f = min(1, max(0, (t - i - .3) / .4))
        for x in range(W):
            dot(x, y, c["sky"][i + (f > (BAYER[y % 4][x % 4] + .5) / 16)])
    if name == "night":
        for _ in range(130):
            x, y = rnd.randrange(W), rnd.randrange(115)
            dot(x, y, rnd.choice(["#f7efcc", "#8f9fc0", "#6d7ea5"]))
            if rnd.random() < .08:
                for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    dot(x + a, y + b, "#6d7ea5")
    ox, oy = (300, 118) if name == "sunset" else (300, 80)
    disc(ox, oy, 19, c["halo"])
    disc(ox, oy, 13, c["orb"])
    if name == "night":
        for a, b, r in ((-4, -3, 3), (5, 3, 2), (-2, 6, 1)):
            disc(ox + a, oy + b, r, "#ddd2ac")

    def cloud(x, y, s):
        puffs = [(0, 0, 6), (9, -4, 8), (20, -2, 7), (29, 1, 5)]
        for shade, off in ((1, 2), (0, 0)):
            for a, b, r in puffs:
                r = int(r * s)
                for yy in range(-r, r + 1):
                    for xx in range(-r, r + 1):
                        if xx * xx + yy * yy <= r * r + r and b * s + yy + off <= 4 + off:
                            dot(x + a * s + xx, y + int(b * s) + yy + off, c["cloud"][shade])

    for x, y, s in ((48, 48, 1.3), (150, 30, .9), (228, 74, .8), (372, 80, 1.2), (425, 34, .8)):
        cloud(x, y, s)

    # Mountains and hills
    for x in range(W):
        top = 118 + 16 * abs(((x + 30) / 62) % 2 - 1) + 9 * abs((x / 23) % 2 - 1) - 14
        for y in range(int(top), 190):
            lit = ((x + 30) / 62) % 2 < 1
            dot(x, y, c["mount"][1 if lit and y < top + 26 - (x % 5) else 0])
    for x in range(W):
        top = 146 + 6 * math.sin(x / 41) + 3 * math.sin(x / 13 + 1)
        for y in range(int(top), 200):
            dot(x, y, c["far"][0])
    for x in range(0, W, 7):
        top = int(146 + 6 * math.sin(x / 41) + 3 * math.sin(x / 13 + 1))
        if rnd.random() < .75:
            h = rnd.randint(4, 8)
            for k in range(h):
                rect(x - k // 2, top - h + k + 1, x + k // 2, top - h + k + 1, c["far"][1])
    for x in range(W):
        top = 166 + 7 * math.sin(x / 57 + 2)
        for y in range(int(top), 215):
            dot(x, y, c["mid"][0 if y > top + 2 else 1])
    for x in range(W):
        for y in range(int(187 + 3 * math.sin(x / 70)), H):
            dot(x, y, c["ground"][0])

    # Path from the door to the viewer
    for y in range(203, H):
        t = (y - 203) / (H - 203)
        cx = 247 + 16 * math.sin(t * 4.2)
        half = 4 + 15 * t
        for x in range(int(cx - half), int(cx + half) + 1):
            edge = x < cx - half + 2 or x > cx + half - 2
            dot(x, y, c["path"][1 if edge or rnd.random() < .05 else 0])
    path_col = {rgb(p) for p in c["path"]}

    # Grass texture
    for _ in range(620):
        x, y = rnd.randrange(W - 3), rnd.randrange(193, H - 2)
        if any(px[x + i, y + j] in path_col for i in range(3) for j in range(2)):
            continue
        col = c["ground"][rnd.choice((1, 1, 2))]
        dot(x, y, col)
        dot(x + 1, y + 1, col)
        dot(x + 2, y, col)

    # Field with crops
    for r in range(4):
        y = 204 + r * 9
        x0, x1 = 34 - r * 5, 146 - r * 2
        rect(x0, y, x1, y + 4, c["soil"][0])
        rect(x0, y + 4, x1, y + 5, c["soil"][1])
        for x in range(x0 + 4, x1 - 3, 8):
            if name == "snow":
                rect(x, y - 1, x + 3, y, c["ground"][2])
                continue
            rect(x + 1, y - 3, x + 1, y + 1, c["leaf"][1])
            for a, b in ((0, -2), (2, -3), (-1, -3), (3, -4)):
                dot(x + a, y + b, c["leaf"][2])
            if r % 2:
                rect(x, y - 1, x + 1, y, "#e08a3a" if name != "night" else "#8a5a48")
    # Fence behind the field
    for x in range(14, 160, 12):
        rect(x, 189, x + 2, 199, c["soil"][0])
        rect(x + 2, 189, x + 2, 199, c["soil"][1])
        dot(x + 1, 188, c["soil"][0])
    for y in (191, 195):
        rect(8, y, 160, y, c["soil"][0])
        rect(8, y + 1, 160, y + 1, c["soil"][1])

    # Pond
    disc(372, 222, 45, c["path"][1], 13)
    disc(372, 222, 42, c["water"][0], 11)
    for _ in range(20):
        a = rnd.uniform(0, 6.28)
        q = rnd.uniform(0, .75)
        x, y = 372 + 40 * q * math.cos(a), 222 + 10 * q * math.sin(a)
        for i in range(rnd.randint(3, 8)):
            dot(x + i - 3, y, c["water"][1])

    # House
    x0, x1, base = 222, 272, 203
    rect(x0, 176, x1, base, c["wall"][0])
    for y in range(180, base, 5):
        rect(x0, y, x1, y, c["wall"][1])
    rect(x0, 176, x1, 178, c["wall"][1])
    for x in (x0, x1 - 1):
        rect(x, 176, x + 1, base, c["soil"][0])
    rect(x0 - 1, base, x1 + 1, base + 1, c["soil"][1])
    rect(259, 146, 266, 162, c["soil"][0])
    rect(258, 145, 267, 147, c["soil"][1])
    for i in range(23):
        y = 154 + i
        inset = max(0, 11 - i // 2)
        rect(x0 - 5 + inset, y, x1 + 5 - inset, y, c["roof"][0])
        if i % 4 == 3:
            rect(x0 - 5 + inset, y, x1 + 5 - inset, y, c["roof"][1])
        elif i:
            for x in range(x0 - 5 + inset + (i // 4 % 2) * 3, x1 + 5 - inset, 7):
                dot(x, y, c["roof"][1])
    rect(242, 187, 252, base, c["soil"][1])
    rect(243, 188, 251, base, c["soil"][0])
    dot(250, 196, "#f3cf6a")
    for wx in (227, 257):
        rect(wx, 185, wx + 10, 195, c["soil"][1])
        rect(wx + 1, 186, wx + 9, 194, c["glass"])
        rect(wx + 5, 186, wx + 5, 194, c["soil"][1])
        rect(wx + 1, 190, wx + 9, 190, c["soil"][1])
    for i, (x, y, r) in enumerate(((264, 138, 3), (268, 129, 4), (275, 118, 5))):
        disc(x, y, r, c["cloud"][i % 2])

    def tree(cx, base, s):
        tw = max(2, int(4 * s))
        rect(cx - tw, base - int(26 * s), cx + tw, base, c["soil"][0])
        rect(cx + tw // 2, base - int(26 * s), cx + tw, base, c["soil"][1])
        rect(cx - tw - 2, base - 1, cx + tw + 2, base, c["soil"][1])
        blobs = [(0, -44, 17), (-15, -34, 13), (15, -34, 13), (0, -30, 15)]
        for tone, dx, dy, dr in ((0, 0, 0, 0), (1, -1, -2, -3), (2, -4, -6, -8)):
            for a, b, r in blobs:
                if r + dr > 0:
                    disc(cx + int((a + dx) * s), base + int((b + dy) * s), max(1, int((r + dr) * s)), c["leaf"][tone])
        for _ in range(int(70 * s)):
            a, b, r = rnd.choice(blobs)
            ang, q = rnd.uniform(0, 6.28), rnd.uniform(0, .8)
            x, y = cx + (a + r * q * math.cos(ang)) * s, base + (b + r * q * math.sin(ang)) * s
            col = c["leaf"][rnd.choice((0, 1, 1, 2))]
            dot(x, y, col)
            dot(x + 1, y, col)

    tree(194, 207, 1.0)
    tree(310, 200, .75)
    tree(438, 212, 1.15)
    tree(462, 204, .7)
    tree(8, 206, .9)

    # Flowers
    if name != "snow":
        for _ in range(70):
            x, y = rnd.randrange(4, W - 4), rnd.randrange(208, H - 3)
            if px[x, y] != rgb(c["ground"][0]):
                continue
            col = rnd.choice(["#f6e8c0", "#e88a8a", "#f1c24b"] if name != "night" else ["#8fa3b8", "#7a6a92"])
            for a, b in ((0, -1), (-1, 0), (1, 0), (0, 1)):
                dot(x + a, y + b, col)
            dot(x, y, "#c97b2c" if name != "night" else "#c9b26a")
    else:
        for _ in range(260):
            dot(rnd.randrange(W), rnd.randrange(H), "#ffffff")
    if name == "night":
        for _ in range(26):
            dot(rnd.randrange(W), rnd.randrange(180, H), "#f5e27a")

    im.quantize(128, dither=Image.Dither.NONE).save(OUT / f"wallpaper-farm-{name}.png", optimize=True)


for scene, colours in SCENES.items():
    draw(scene, colours)
