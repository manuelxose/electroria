"""Genera portadas de blog 1280x720 (WebP) con la identidad de marca. Uso: python scripts/make-blog-covers.py"""
import os
from PIL import Image, ImageDraw, ImageFont

W, H, S = 1280, 720, 2
OUT = os.path.join(os.path.dirname(__file__), "..", "apps", "web", "src", "assets", "images", "blog")
INK, AMBER = (20, 33, 61), (242, 169, 0)
TINT_B, TINT_A, PAPER = (234, 241, 251), (255, 241, 207), (252, 251, 248)
LINE = (190, 205, 226)

def font(size):
    for f in ("bahnschrift.ttf", "arialbd.ttf"):
        try: return ImageFont.truetype(os.path.join("C:/Windows/Fonts", f), size * S)
        except OSError: pass
    return ImageFont.load_default()

def base(bg):
    im = Image.new("RGB", (W * S, H * S), bg)
    d = ImageDraw.Draw(im)
    for x in range(0, W, 40): d.line([(x * S, 0), (x * S, H * S)], fill=LINE, width=1)
    for y in range(0, H, 40): d.line([(0, y * S), (W * S, y * S)], fill=LINE, width=1)
    return im, d

def P(*pts): return [(x * S, y * S) for x, y in pts]
def R(x0, y0, x1, y1): return [x0 * S, y0 * S, x1 * S, y1 * S]
def line(d, pts, w=10, c=INK): d.line(P(*pts), fill=c, width=w * S, joint="curve")
def rrect(d, box, r=16, fill=None, outline=INK, w=8): d.rounded_rectangle(R(*box), radius=r * S, fill=fill, outline=outline, width=w * S)
def bolt(d, cx, cy, s=1.0, c=AMBER):
    pts = [(0, -80), (-45, 10), (-5, 10), (-20, 80), (45, -15), (5, -15), (30, -80)]
    d.polygon(P(*[(cx + x * s, cy + y * s) for x, y in pts]), fill=c, outline=INK, width=6 * S)

def panel(d):  # cuadro eléctrico con magnetotérmicos
    rrect(d, (700, 150, 1100, 560), 20, fill=PAPER)
    rrect(d, (730, 185, 1070, 270), 10, fill=TINT_B, w=6)
    for i in range(5):
        x = 745 + i * 66
        rrect(d, (x, 205, x + 46, 255), 6, fill=PAPER, w=5)
        d.rectangle(R(x + 14, 215, x + 32, 235), fill=AMBER if i == 2 else INK)
    for r_ in range(2):
        for i in range(5):
            x = 745 + i * 66; y = 300 + r_ * 125
            rrect(d, (x, y, x + 46, y + 100), 6, fill=PAPER, w=5)
            d.rectangle(R(x + 12, y + 16, x + 34, y + 50), fill=AMBER if (i + r_) % 3 == 0 else INK)
def house(d):
    d.polygon(P((620, 360), (900, 150), (1180, 360)), fill=TINT_A, outline=INK, width=8 * S)
    rrect(d, (680, 350, 1120, 580), 6, fill=PAPER)
    rrect(d, (870, 440, 950, 580), 6, fill=TINT_B, w=6)
    bolt(d, 900, 285, 0.9)
def car(d):  # coche + enchufe
    rrect(d, (640, 380, 1130, 520), 40, fill=PAPER)
    d.polygon(P((720, 380), (790, 290), (990, 290), (1060, 380)), fill=TINT_B, outline=INK, width=8 * S)
    for x in (760, 1010): d.ellipse(R(x - 45, 475, x + 45, 565), fill=INK, outline=INK)
    for x in (760, 1010): d.ellipse(R(x - 18, 502, x + 18, 538), fill=PAPER)
    bolt(d, 885, 450, 0.45)
    rrect(d, (1150, 230, 1230, 340), 20, fill=TINT_A, w=7); line(d, [(1190, 340), (1190, 420), (1100, 440)], 8)
def diff(d):  # interruptor + rayo
    rrect(d, (760, 140, 1040, 580), 26, fill=PAPER)
    rrect(d, (810, 200, 990, 390), 14, fill=TINT_B, w=7)
    d.rectangle(R(850, 235, 950, 350), fill=INK)
    d.rectangle(R(850, 235, 950, 290), fill=AMBER)
    bolt(d, 900, 480, 0.6)
def clip(d):  # checklist
    rrect(d, (740, 130, 1060, 590), 22, fill=PAPER)
    rrect(d, (830, 105, 970, 165), 14, fill=AMBER, w=7)
    for i in range(4):
        y = 215 + i * 90
        rrect(d, (780, y, 830, y + 50), 8, fill=TINT_B, w=6)
        line(d, [(790, y + 26), (803, y + 40), (822, y + 12)], 8, AMBER if i < 3 else INK)
        line(d, [(860, y + 25), (1020, y + 25)], 9, LINE)
def gauge(d):
    d.pieslice(R(680, 200, 1120, 640), 180, 360, fill=TINT_B, outline=INK, width=8 * S)
    d.pieslice(R(680, 200, 1120, 640), 270, 340, fill=AMBER, outline=INK, width=8 * S)
    d.rectangle(R(690, 420, 1110, 430), fill=PAPER)
    line(d, [(900, 420), (1000, 300)], 12); d.ellipse(R(878, 398, 922, 442), fill=INK)
    rrect(d, (800, 480, 1000, 570), 14, fill=PAPER, w=7); bolt(d, 900, 525, 0.4)
def doc(d):  # certificado
    rrect(d, (760, 120, 1080, 600), 18, fill=PAPER)
    for i in range(5): line(d, [(810, 200 + i * 55), (1030 if i != 4 else 930, 200 + i * 55)], 9, LINE)
    d.ellipse(R(900, 470, 1030, 600), fill=AMBER, outline=INK, width=8 * S)
    line(d, [(935, 535), (960, 560), (1000, 505)], 10)
def circuit(d):  # componentes
    line(d, [(640, 220), (860, 220), (860, 340), (1160, 340)], 9); line(d, [(640, 520), (900, 520), (900, 400), (1160, 400)], 9)
    for (x, y) in ((860, 220), (900, 520)): d.ellipse(R(x - 22, y - 22, x + 22, y + 22), fill=AMBER, outline=INK, width=7 * S)
    rrect(d, (760, 290, 960, 460), 14, fill=PAPER); bolt(d, 860, 375, 0.55)
    rrect(d, (1040, 150, 1180, 250), 12, fill=TINT_B, w=7)

COVERS = {
  "instalacion-electrica-vivienda": ("Vivienda", TINT_A, house),
  "cuadros-funcionamiento": ("Cuadros", TINT_B, panel),
  "cuadros-normativa": ("Normativa", TINT_B, doc),
  "boletin-electrico-cie": ("Trámites", TINT_A, doc),
  "revision-vivienda-antigua": ("Reformas", TINT_B, clip),
  "recarga-vehiculo-electrico": ("Movilidad", TINT_A, car),
  "salta-diferencial": ("Seguridad", TINT_B, diff),
  "mantenimiento-comunidades-locales": ("Mantenimiento", TINT_A, panel),
  "potencia-contratada-ahorro": ("Ahorro", TINT_B, gauge),
}
os.makedirs(OUT, exist_ok=True)
for name, (tag, bg, art) in COVERS.items():
    im, d = base(bg)
    layer = Image.new("RGBA", im.size, (0, 0, 0, 0))
    art(ImageDraw.Draw(layer))
    box = layer.getbbox()  # centra y amplía la ilustración en el lienzo
    crop = layer.crop(box)
    k = min(720 * S / crop.width, 400 * S / crop.height)
    crop = crop.resize((int(crop.width * k), int(crop.height * k)), Image.LANCZOS)
    im.paste(crop, ((W * S - crop.width) // 2, (H * S - crop.height) // 2 + 0 * S), crop)
    d = ImageDraw.Draw(im)
    f = font(34); tw = d.textlength(tag.upper(), font=f)
    rrect(d, (70, 70, 70 + tw / S + 56, 140), 8, fill=INK, outline=INK, w=2)
    d.text((98 * S, 82 * S), tag.upper(), font=f, fill=PAPER)
    d.ellipse(R(70, 580, 110, 620), fill=AMBER)
    d.text((126 * S, 574 * S), "ELECTRORIA", font=font(40), fill=INK)
    im.resize((W, H), Image.LANCZOS).save(os.path.join(OUT, name + ".webp"), quality=82, method=6)
    print(name)
