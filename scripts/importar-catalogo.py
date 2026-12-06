#!/usr/bin/env python3
"""Une los JSON extraídos de los catálogos y genera src/data/products.json.

Uso: python3 scripts/importar-catalogo.py CARPETA_CON_JSON [CARPETA_CON_JSON ...]

Cada JSON de entrada es un array de productos con el formato de la extracción:
code, brand, name, line, type, category, family, gender, size, priceList, price,
promo, isKit, includes, notes, desc, page.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / 'src' / 'data' / 'products.json'

CATEGORIAS = {'perfumeria', 'rostro', 'cuerpo', 'maquillaje', 'cabello', 'hombre-cuidado', 'ninos', 'hogar', 'joyeria', 'accesorios'}
FAMILIAS = {'floral', 'ambar', 'amaderado', 'citrico', 'fresco', 'gourmand', 'chipre'}
GENEROS = {'ella', 'el', 'unisex'}

# Paleta por categoría para las ilustraciones (variación por línea).
PALETA = {
    'perfumeria': ['#2f7f8a', '#3b2a20', '#8a6aa8', '#b8483a', '#c99a2e', '#203a4c', '#7d2140', '#6f9a5b', '#e48aa0', '#4a2617'],
    'rostro': ['#c9b8a6', '#d7c6e6', '#e9dcc9', '#b9cfd6', '#e6c3b3'],
    'cuerpo': ['#a86f3c', '#e5a628', '#c0435c', '#f2c6c2', '#7d8b6f', '#d98c5f'],
    'maquillaje': ['#a5203c', '#d9a382', '#2a2a2a', '#c46a7a', '#8c4a5a'],
    'cabello': ['#56713b', '#3d5a52', '#8a7a4a', '#5a6f8a'],
    'hombre-cuidado': ['#1f2a36', '#2c5d8a', '#4a4a4a', '#3b4a3a'],
    'ninos': ['#f4d9a8', '#a8d4f4', '#f4b8c8'],
    'hogar': ['#b4532f', '#7d8b6f', '#c2a060', '#6b4a2b'],
    'joyeria': ['#c2a060', '#b8b8c0', '#d4a373', '#a88c5a'],
    'accesorios': ['#5a2a48', '#3b4a60', '#8a5a3a'],
}

DESTACADAS = re.compile(r'kaiak|essencial|ekos|tododia|chronos|luna|humor|far away|imari|black suede|anew|ohm|gaia|osad|ccori|temptation|dulce vanidad|solo|cielo', re.I)


def entero(v):
    if v is None or v == '':
        return None
    if isinstance(v, (int, float)):
        return int(v)
    d = re.sub(r'[^0-9]', '', str(v))
    return int(d) if d else None


def color(cat, clave):
    pal = PALETA.get(cat, PALETA['accesorios'])
    h = int(hashlib.md5(clave.encode()).hexdigest(), 16)
    return pal[h % len(pal)]


def limpiar(p, avisos):
    brand = str(p.get('brand', '')).lower().strip()
    code = re.sub(r'[^0-9A-Za-z]', '', str(p.get('code') or ''))
    name = re.sub(r'\s+', ' ', str(p.get('name') or '')).strip()
    price = entero(p.get('price'))
    if brand not in {'natura', 'avon', 'yanbal'} or not code or not name or not price:
        avisos.append(f'descartado (datos incompletos): {brand} {code} {name!r} {price}')
        return None
    regular = entero(p.get('priceList'))
    if regular is not None and regular <= price:
        regular = None
    cat = p.get('category') if p.get('category') in CATEGORIAS else 'accesorios'
    fam = p.get('family') if p.get('family') in FAMILIAS else None
    if cat != 'perfumeria' and not p.get('isKit'):
        fam = None
    gen = p.get('gender') if p.get('gender') in GENEROS else 'unisex'
    line = (p.get('line') or '').strip() or None
    ocasiones = []
    if cat in {'perfumeria', 'joyeria'} or p.get('isKit'):
        ocasiones.append('regalo')
    if price < 50_000:
        ocasiones.append('detalle')
    if cat in {'rostro', 'cuerpo', 'cabello'}:
        ocasiones.append('autocuidado')
    return {
        'id': f'{brand[:3]}-{code}'.lower(),
        'code': code,
        'brand': brand,
        'name': name,
        'line': line or '',
        'type': (p.get('type') or '').strip(),
        'category': cat,
        'family': fam,
        'gender': gen,
        'size': (p.get('size') or '').strip(),
        'priceRegular': regular,
        'priceCatalog': price,
        'promo': (p.get('promo') or None),
        'isKit': bool(p.get('isKit')),
        'includes': [str(x) for x in (p.get('includes') or [])][:8],
        'notes': (p.get('notes') or None),
        'desc': (p.get('desc') or '').strip()[:160],
        'page': entero(p.get('page')),
        'color': color(cat, line or name),
        'bestseller': False,
        'occasions': ocasiones,
        '_destacable': bool(DESTACADAS.search(f'{line} {name}')) and cat == 'perfumeria',
    }


def prefijo_comun(a, b):
    n = 0
    for x, y in zip(a, b):
        if x.lower() != y.lower():
            break
        n += 1
    return n


def agrupar_variantes(productos):
    """Une tonos/letras del mismo producto (misma marca, página, precio y tipo) en una ficha con variantes."""
    grupos = {}
    for p in productos:
        if p['isKit'] or p['category'] == 'perfumeria':
            grupos[('solo', p['id'])] = [p]
            continue
        clave = (p['brand'], p['page'], p['priceCatalog'], p['type'].lower(), p['category'])
        grupos.setdefault(clave, []).append(p)
    salida = []
    for g in grupos.values():
        if len(g) == 1:
            salida.append(g[0]); continue
        # Subagrupar por nombre base: comparten un prefijo largo.
        g.sort(key=lambda p: p['name'])
        racimos = []
        for p in g:
            for r in racimos:
                base = r[0]['name']
                n = prefijo_comun(base, p['name'])
                if n >= max(8, int(0.55 * min(len(base), len(p['name'])))):
                    r.append(p); break
            else:
                racimos.append([p])
        for r in racimos:
            if len(r) == 1:
                salida.append(r[0]); continue
            n = min(prefijo_comun(r[0]['name'], x['name']) for x in r[1:])
            base = r[0]['name'][:n].rstrip(' -–·,(').strip()
            # Cortar en límite de palabra
            if n < len(r[0]['name']) and r[0]['name'][n - 1:n] != ' ':
                base = base.rsplit(' ', 1)[0] if ' ' in base else base
            principal = dict(r[0])
            principal['name'] = base or r[0]['name']
            principal['variants'] = [
                {'code': x['code'], 'label': (x['name'][len(base):].strip(' -–·,()') or x['name'])} for x in r
            ]
            principal['desc'] = next((x['desc'] for x in r if x['desc']), '')
            principal['notes'] = None
            principal['bestseller'] = any(x.get('bestseller') for x in r)
            principal['_destacable'] = any(x.get('_destacable') for x in r)
            salida.append(principal)
    return salida


def main(carpetas):
    avisos = []
    vistos = {}
    for carpeta in carpetas:
        for f in sorted(Path(carpeta).glob('*.json')):
            try:
                datos = json.loads(f.read_text(encoding='utf-8'))
            except json.JSONDecodeError as e:
                avisos.append(f'{f.name}: JSON inválido ({e})')
                continue
            for p in datos:
                q = limpiar(p, avisos)
                if not q:
                    continue
                prev = vistos.get(q['id'])
                # Si se repite el código, quedarse con el registro más completo.
                if prev is None or len(json.dumps(q)) > len(json.dumps(prev)):
                    vistos[q['id']] = q
    productos = agrupar_variantes(list(vistos.values()))
    # Favoritos: perfumes de líneas reconocidas con mayor descuento, 4 por marca.
    for marca in ('natura', 'avon', 'yanbal'):
        cand = [p for p in productos if p['brand'] == marca and p['_destacable'] and not p['isKit']]
        cand.sort(key=lambda p: -((p['priceRegular'] or p['priceCatalog']) - p['priceCatalog']))
        lineas = set()
        for p in cand:
            clave = (p['line'] or p['name'].split()[0]).lower()
            if clave in lineas:
                continue
            lineas.add(clave)
            p['bestseller'] = True
            if len(lineas) == 4:
                break
    for p in productos:
        del p['_destacable']
    productos.sort(key=lambda p: (p['brand'], p['page'] or 0, p['name']))
    SALIDA.write_text(json.dumps(productos, ensure_ascii=False, indent=0), encoding='utf-8')
    por_marca = {m: sum(1 for p in productos if p['brand'] == m) for m in ('natura', 'avon', 'yanbal')}
    print(f'{len(productos)} productos → {SALIDA.relative_to(RAIZ)}  {por_marca}')
    for a in avisos[:40]:
        print('  ·', a)
    if len(avisos) > 40:
        print(f'  · … y {len(avisos) - 40} avisos más')


if __name__ == '__main__':
    main(sys.argv[1:] or ['.'])
