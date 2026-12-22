"""Schneidet die PNGs aus erzeugen.ps1 zu und speichert sie einheitlich als WebP in diesem Ordner.
Aufruf: python bilder/zuschneiden.py <Ordner mit den PNGs>"""
import sys, pathlib
from PIL import Image, ImageChops

quelle, ziel = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).parent
BREITE, HOEHE = 1120, 560   # gleiches Format für alle Bilder
for p in sorted(quelle.glob('*.png')):
    b = Image.open(p).convert('RGB')
    kasten = ImageChops.difference(b, Image.new('RGB', b.size, 'white')).getbbox()
    b = b.crop(kasten)
    if abs(b.height * BREITE / b.width - HOEHE) > 6: raise SystemExit(f'{p.name}: anderes Seitenverhältnis, bitte Spaltenbreiten prüfen')
    b = b.resize((BREITE, HOEHE), Image.LANCZOS)
    b.save(ziel / (p.stem + '.webp'), quality=82, method=6)
    print(p.stem, b.size, (ziel / (p.stem + '.webp')).stat().st_size)
