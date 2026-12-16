"""
dividir_existentes.py — Corta los lomos que YA están en database_custom.json como una sola
imagen con varios lomos pegados (God of War, inFAMOUS, Resistance...).

   python scripts/dividir_existentes.py              -> SOLO LISTA los candidatos y genera una
                                                        hoja de previsualización. No toca nada.
   python scripts/dividir_existentes.py --aplicar    -> hace los cortes (pide escribir SI antes).

Qué hace con --aplicar, para cada imagen combinada:
  1. Hace una copia de seguridad de database_custom.json (database_custom.json.bak-FECHA).
  2. Sube cada lomo suelto a B2 (custom/{id}_1.webp, {id}_2.webp...) y lo guarda en custom_spines/.
  3. Sustituye la entrada combinada por las nuevas en la base de datos (mismo autor, consola, fecha;
     el título lleva "(Parte N)").
  4. Mueve el archivo local original a custom_spines/_combinadas/.
  NO borra NADA de Backblaze: el original combinado se queda en B2 y se lista al final
  por si quieres borrarlo tú más adelante.

Si algún lomo suelto ya existe en la base de datos (mismo hash), esa imagen se salta y se avisa.
"""
import os
import sys
import json
import time
import shutil
import hashlib
from io import BytesIO

import boto3
import requests
from PIL import Image
from dotenv import load_dotenv

from spine_splitter import split_spines

load_dotenv(override=True)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # mi-app-spines/
DB_JSON_PATH = os.path.join(BASE_DIR, "public", "database_custom.json")
LOCAL_DIR = os.path.join(BASE_DIR, "custom_spines")
COMBINED_DIR = os.path.join(LOCAL_DIR, "_combinadas")
PREVIEW_PATH = os.path.join(BASE_DIR, "preview_cortes.png")
B2_FOLDER = "custom"
B2_BUCKET_NAME = os.getenv('B2_BUCKET_NAME')
B2_PUBLIC_URL_PREFIX = os.getenv('B2_PUBLIC_URL_PREFIX', '').strip()


def get_image_hash(img):
    small = img.convert("L").resize((16, 16), Image.Resampling.LANCZOS)
    return hashlib.md5(small.tobytes()).hexdigest()


def load_db():
    with open(DB_JSON_PATH, 'r', encoding='utf-8') as f:
        return json.load(f)


def save_db(data):
    tmp = DB_JSON_PATH + ".tmp"
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    if os.path.getsize(tmp) > 0:
        os.replace(tmp, DB_JSON_PATH)


def open_entry_image(entry):
    """Imagen del lomo: primero el archivo local, si no se descarga de su URL."""
    local = os.path.join(LOCAL_DIR, f"{entry['id']}.webp")
    if os.path.exists(local):
        return Image.open(local), local
    url = entry.get('src') or entry.get('image')
    if not url:
        return None, None
    r = requests.get(url, timeout=20)
    if r.status_code != 200:
        return None, None
    return Image.open(BytesIO(r.content)), None


def find_candidates(data):
    """[(entrada, [trozos PIL], ruta_local_o_None)] de las imágenes que traen varios lomos."""
    found = []
    for i, e in enumerate(data, 1):
        try:
            img, local = open_entry_image(e)
            if img is None:
                continue
            pieces = split_spines(img)
            if len(pieces) > 1:
                found.append((e, pieces, local))
        except Exception as ex:
            print(f"⚠️ No se pudo revisar {e.get('id')}: {ex}")
        if i % 50 == 0:
            print(f"   ... {i}/{len(data)} revisadas")
    return found


def make_preview(found):
    """Hoja con los trozos de cada candidato para comprobar los cortes a ojo."""
    tiles = []
    for e, pieces, _ in found:
        for p in pieces:
            p = p.convert("RGB")
            tiles.append(p.resize((60, int(60 * p.height / p.width))))
        tiles.append(None)                                   # hueco entre una imagen y la siguiente
    if not tiles:
        return
    H = min(max(t.height for t in tiles if t is not None), 600)
    tiles = [t if t is not None else Image.new("RGB", (60, H), "#888") for t in tiles]
    cols_per_row = 18
    rows = [tiles[i:i + cols_per_row] for i in range(0, len(tiles), cols_per_row)]
    sheet = Image.new("RGB", (cols_per_row * 66, len(rows) * (H + 6)), "#888")
    for r, row in enumerate(rows):
        for c, t in enumerate(row):
            sheet.paste(t.crop((0, 0, t.width, H)), (c * 66, r * (H + 6)))
    sheet.save(PREVIEW_PATH)


def apply_cuts(data, found):
    s3 = boto3.client('s3', endpoint_url=os.getenv('B2_ENDPOINT_URL'),
                      aws_access_key_id=os.getenv('B2_ACCESS_KEY'),
                      aws_secret_access_key=os.getenv('B2_SECRET_KEY'))
    prefix = B2_PUBLIC_URL_PREFIX or f"https://cdn.thespinearchive.xyz/file/{B2_BUCKET_NAME}"
    existing_hashes = {e['hash'] for e in data if 'hash' in e}
    existing_ids = {e['id'] for e in data}

    backup = f"{DB_JSON_PATH}.bak-{time.strftime('%Y%m%d-%H%M')}"
    shutil.copy2(DB_JSON_PATH, backup)
    print(f"💾 Copia de seguridad: {backup}")

    done, skipped, orig_b2 = 0, [], []
    for e, pieces, local in found:
        hashes = [get_image_hash(p) for p in pieces]
        new_ids = [f"{e['id']}_{k}" for k in range(1, len(pieces) + 1)]
        if any(h in existing_hashes for h in hashes) or any(n in existing_ids for n in new_ids):
            skipped.append(e['id'])
            print(f"⏭️  {e['id']}: algún lomo suelto ya existe, se salta (revísalo a mano)")
            continue

        new_entries = []
        for k, (piece, h, nid) in enumerate(zip(pieces, hashes, new_ids), 1):
            buf = BytesIO()
            piece.convert("RGBA").save(buf, format="WEBP", quality=85)
            os.makedirs(LOCAL_DIR, exist_ok=True)
            with open(os.path.join(LOCAL_DIR, f"{nid}.webp"), 'wb') as f:
                f.write(buf.getvalue())
            buf.seek(0)
            key = f"{B2_FOLDER}/{nid}.webp"
            s3.upload_fileobj(buf, B2_BUCKET_NAME, key, ExtraArgs={'ContentType': 'image/webp'})
            url = f"{prefix.rstrip('/')}/{key}"
            ne = dict(e)
            ne.update({"id": nid, "title": f"{e['title']} (Parte {k})", "src": url, "image": url, "hash": h})
            new_entries.append(ne)

        # Sustituye la entrada combinada por las nuevas (en la misma posición)
        pos = next(i for i, x in enumerate(data) if x['id'] == e['id'])
        data[pos:pos + 1] = new_entries
        for ne in new_entries:
            existing_ids.add(ne['id'])
            existing_hashes.add(ne['hash'])
        save_db(data)

        if local and os.path.exists(local):
            os.makedirs(COMBINED_DIR, exist_ok=True)
            shutil.move(local, os.path.join(COMBINED_DIR, os.path.basename(local)))
        orig_b2.append(f"{B2_FOLDER}/{e['id']}.webp")
        done += 1
        print(f"✂️  {e['id']} -> {', '.join(new_ids)}")

    print(f"\n✨ {done} imágenes cortadas, {len(skipped)} saltadas.")
    if orig_b2:
        print("\nLos originales combinados SIGUEN en Backblaze (no se ha borrado nada). Cuando quieras limpiarlos:")
        for k in orig_b2:
            print("   ", k)


if __name__ == "__main__":
    data = load_db()
    print(f"📚 database_custom.json: {len(data)} entradas. Buscando imágenes con varios lomos...\n")
    found = find_candidates(data)

    if not found:
        print("✅ No hay imágenes con varios lomos.")
        sys.exit(0)

    print(f"\n🔎 {len(found)} imágenes traen varios lomos:\n")
    for e, pieces, _ in found:
        dims = " + ".join(f"{p.width}x{p.height}" for p in pieces)
        print(f"  {e['id']:<14} {len(pieces)} lomos  [{dims}]  {e.get('title', '')[:50]}")
    make_preview(found)
    print(f"\n🖼️  Previsualización de los cortes: {PREVIEW_PATH}")

    if "--aplicar" not in sys.argv:
        print("\n(Solo listado. No se ha tocado nada. Para cortar de verdad: python scripts/dividir_existentes.py --aplicar)")
        sys.exit(0)

    resp = input("\nEscribe SI para cortar estas imágenes y subir los lomos sueltos a B2: ").strip()
    if resp != "SI":
        print("Cancelado, no se ha hecho nada.")
        sys.exit(0)
    apply_cuts(data, found)
