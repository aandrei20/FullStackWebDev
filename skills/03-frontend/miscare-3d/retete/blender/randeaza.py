# Randează un poster sau o rotire completă în cadre WebP. Nu salvează fișierul .blend.
# blender -b model.blend --python-exit-code 1 --python randeaza.py -- public/hero [--cadre 60] [--motor cycles]
# 1 cadru: poster.webp. Mai multe: cadru-000.webp, cadru-001.webp… pentru rețeta 14.
import argparse
import math
import os
import sys

import bpy
from mathutils import Matrix, Vector

p = argparse.ArgumentParser(prog="randeaza.py")
p.add_argument("folder")
p.add_argument("--cadre", type=int, default=1)
p.add_argument("--latime", type=int, default=1600)
p.add_argument("--inaltime", type=int, default=1000)
p.add_argument("--motor", choices=["eevee", "cycles"], default="eevee")
p.add_argument("--mostre", type=int, default=64)
p.add_argument("--calitate", type=int, default=82)
p.add_argument("--opac", action="store_true", help="păstrează fundalul lumii; altfel e transparent")
a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])

scena = bpy.context.scene
if not scena.camera:
    raise SystemExit("Scena nu are cameră activă.")

r = scena.render
r.resolution_x, r.resolution_y, r.resolution_percentage = a.latime, a.inaltime, 100
r.film_transparent = not a.opac
r.image_settings.file_format = "WEBP"
r.image_settings.color_mode = "RGB" if a.opac else "RGBA"
r.image_settings.quality = a.calitate
if a.motor == "cycles":
    r.engine = "CYCLES"
    scena.cycles.samples = a.mostre
    scena.cycles.use_denoising = True
    # Placa video, dacă există. Setarea trăiește doar în procesul ăsta.
    pref = bpy.context.preferences.addons["cycles"].preferences
    for tip in ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI"):
        try:
            pref.compute_device_type = tip
        except TypeError:
            continue
        pref.refresh_devices()
        placi = [d for d in pref.devices if d.type == tip]
        if placi:
            for d in pref.devices:
                d.use = d.type == tip
            scena.cycles.device = "GPU"
            print("PLACA:", tip, [d.name for d in placi])
            break
    else:
        print("PLACA: niciuna, randez pe procesor")
else:
    r.engine = "BLENDER_EEVEE"
    scena.eevee.taa_render_samples = a.mostre

folder = os.path.abspath(a.folder)
os.makedirs(folder, exist_ok=True)

# Camera se rotește în jurul centrului obiectelor vizibile, pe verticală. Lumina rămâne pe loc.
colturi = [o.matrix_world @ Vector(c) for o in scena.objects if o.type == "MESH" and not o.hide_render for c in o.bound_box]
if not colturi:
    raise SystemExit("Nu există obiecte de randat.")
centru = Vector([(min(c[i] for c in colturi) + max(c[i] for c in colturi)) / 2 for i in range(3)])
start = scena.camera.matrix_world.copy()
if a.cadre > 1:
    for c in list(scena.camera.constraints):
        scena.camera.constraints.remove(c)
    scena.camera.parent = None
    scena.camera.animation_data_clear()

total = 0
for i in range(a.cadre):
    if a.cadre > 1:
        rotire = Matrix.Rotation(2 * math.pi * i / a.cadre, 4, "Z")
        scena.camera.matrix_world = Matrix.Translation(centru) @ rotire @ Matrix.Translation(-centru) @ start
    cale = os.path.join(folder, "poster.webp" if a.cadre == 1 else f"cadru-{i:03d}.webp")
    r.filepath = cale
    bpy.ops.render.render(write_still=True)
    total += os.path.getsize(cale)
print(f"SCRIS: {a.cadre} imagini în {folder}, {total / 1024:.0f} KB în total")
