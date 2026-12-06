#!/usr/bin/env python3
"""Genera public/catalogo/<marca>/<pagina>.webp solo para las páginas que tienen productos.

Uso: python3 scripts/miniaturas.py --natura natura.pdf --avon avon.pdf --yanbal carpeta_con_N.webp
"""
import argparse, json, subprocess, tempfile
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ANCHO = 520

def guardar(im, destino):
    im = im.convert('RGB')
    if im.width > ANCHO:
        im = im.resize((ANCHO, round(im.height * ANCHO / im.width)), Image.LANCZOS)
    destino.parent.mkdir(parents=True, exist_ok=True)
    im.save(destino, 'WEBP', quality=68, method=6)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--natura'); ap.add_argument('--avon'); ap.add_argument('--yanbal')
    a = ap.parse_args()
    prods = json.loads((RAIZ / 'src/data/products.json').read_text())
    paginas = {}
    for p in prods:
        if p.get('page'):
            paginas.setdefault(p['brand'], set()).add(p['page'])
    for marca, origen in (('natura', a.natura), ('avon', a.avon), ('yanbal', a.yanbal)):
        if not origen:
            continue
        n = 0
        for pag in sorted(paginas.get(marca, ())):
            destino = RAIZ / 'public/catalogo' / marca / f'{pag}.webp'
            if destino.exists():
                continue
            if origen.endswith('.pdf'):
                with tempfile.TemporaryDirectory() as t:
                    subprocess.run(['pdftoppm', '-f', str(pag), '-l', str(pag), '-r', '72', '-png', origen, f'{t}/p'], check=True, capture_output=True)
                    archivos = list(Path(t).glob('*.png'))
                    if not archivos:
                        continue
                    guardar(Image.open(archivos[0]), destino)
            else:
                f = Path(origen) / f'{pag}.webp'
                if not f.exists():
                    continue
                guardar(Image.open(f), destino)
            n += 1
        print(f'{marca}: {n} miniaturas nuevas')

if __name__ == '__main__':
    main()
