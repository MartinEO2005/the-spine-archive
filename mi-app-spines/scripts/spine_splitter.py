"""
spine_splitter.py — Parte en lomos sueltos una imagen que trae varios lomos juntos
(p. ej. "God of War III + God of War 2018", "inFAMOUS Second Son + First Light",
"Resistance Trilogy").

Cómo funciona
-------------
Los lomos de una misma imagen van separados por una franja VERTICAL lisa (blanca, negra
o transparente) que ocupa todo el alto. Un lomo normal nunca tiene una columna lisa de
arriba abajo, porque la cabecera (azul/negra) y el cuerpo son de colores distintos.

  1. Se buscan las columnas "lisas" (casi un solo color en todo el alto).
  2. Las franjas lisas del interior son los separadores; las de los bordes son márgenes.
  3. Se corta por los separadores.
  4. Solo se acepta el corte si TODOS los trozos parecen lomos de verdad:
     proporción alto/ancho suficiente y anchos parecidos entre sí.
     Si algo no cuadra se devuelve la imagen entera, sin tocar (conservador).

Uso:
    from spine_splitter import split_spines
    pieces = split_spines(img)        # lista de imágenes PIL (1 si no hay nada que cortar)
"""
import numpy as np
from PIL import Image

FLAT_TOLERANCE = 14        # diferencia máxima de color (0-255) para contar como "liso"
FLAT_COLUMN_FRACTION = 0.97  # % de filas de la columna que deben ser lisas
MIN_GAP_PX = 3             # ancho mínimo de una franja separadora
MIN_GAP_FRACTION = 0.004   # ... o este % del ancho de la imagen (el mayor de los dos)
MIN_PIECE_RATIO = 8.0      # alto/ancho mínimo de cada trozo (un lomo suelto ronda 9.7-15)
MAX_IMAGE_RATIO = 8.5      # una imagen con proporción >= 8.5 ya es UN lomo (DS 9.7, PS3 10.5, PS4/5 11.4):
                           # nunca se corta (evita partir plantillas o diseños con zonas lisas)
MAX_WIDTH_SPREAD = 1.5     # el trozo más ancho no puede pasar 1.5x al más estrecho
MAX_PIECES = 8


def _flat_columns(arr):
    """Booleano por columna: True si la columna es (casi) de un solo color o transparente."""
    h = arr.shape[0]
    alpha = arr[:, :, 3]
    transparent = (alpha < 16).mean(axis=0) >= FLAT_COLUMN_FRACTION

    rgb = arr[:, :, :3].astype(np.int16)
    # Color típico de cada columna = mediana (robusta a pequeños adornos)
    med = np.median(rgb, axis=0)                                   # (w, 3)
    close = (np.abs(rgb - med[None, :, :]).max(axis=2) <= FLAT_TOLERANCE)  # (h, w)
    flat = close.mean(axis=0) >= FLAT_COLUMN_FRACTION
    return flat | transparent


def _runs(mask):
    """[(inicio, fin_exclusivo)] de las rachas de True."""
    runs, start = [], None
    for i, v in enumerate(mask):
        if v and start is None:
            start = i
        elif not v and start is not None:
            runs.append((start, i))
            start = None
    if start is not None:
        runs.append((start, len(mask)))
    return runs


def find_spine_boxes(img):
    """Devuelve [(x0, x1)] de cada lomo detectado, o [] si no se debe cortar."""
    rgba = img.convert("RGBA")
    arr = np.asarray(rgba)
    h, w = arr.shape[:2]
    if w < 20 or h < 20:
        return []
    if h / w >= MAX_IMAGE_RATIO:      # ya tiene forma de un solo lomo
        return []

    flat = _flat_columns(arr)
    min_gap = max(MIN_GAP_PX, int(round(w * MIN_GAP_FRACTION)))

    # Rachas lisas -> separadores (interiores) y márgenes (en los bordes)
    gaps = [(a, b) for a, b in _runs(flat) if (b - a) >= min_gap]
    interior = [(a, b) for a, b in gaps if a > 0 and b < w]
    if not interior:
        return []

    # Trozos de contenido entre separadores, recortando cualquier columna lisa de los bordes
    cuts, prev = [], 0
    for a, b in interior:
        cuts.append((prev, a))
        prev = b
    cuts.append((prev, w))

    boxes = []
    for x0, x1 in cuts:
        while x0 < x1 and flat[x0]:
            x0 += 1
        while x1 > x0 and flat[x1 - 1]:
            x1 -= 1
        if x1 - x0 > 0:
            boxes.append((x0, x1))

    if not (2 <= len(boxes) <= MAX_PIECES):
        return []

    widths = [x1 - x0 for x0, x1 in boxes]
    # Cada trozo debe parecer un lomo y todos deben medir algo parecido
    if any(h / wd < MIN_PIECE_RATIO for wd in widths):
        return []
    if max(widths) / min(widths) > MAX_WIDTH_SPREAD:
        return []
    return boxes


def split_spines(img):
    """Lista de imágenes PIL: los lomos sueltos, o [img] si no hay nada que cortar."""
    boxes = find_spine_boxes(img)
    if not boxes:
        return [img]
    return [img.crop((x0, 0, x1, img.height)) for x0, x1 in boxes]
