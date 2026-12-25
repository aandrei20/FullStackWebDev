# Verifică scena și o exportă ca GLB pentru web. Nu salvează și nu schimbă fișierul .blend de pe disc.
# blender -b model.blend --python-exit-code 1 --python export-web.py -- iesire.glb [--colectie Web] [--triunghiuri 100000]
import argparse
import os
import sys

import bpy

p = argparse.ArgumentParser(prog="export-web.py")
p.add_argument("iesire")
p.add_argument("--colectie", help="exportă doar colecția asta; fără ea, tot ce se randează")
p.add_argument("--triunghiuri", type=int, default=100_000, help="bugetul scenei")
p.add_argument("--textura", type=int, default=2048, help="latura maximă a unei texturi, în pixeli")
a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])

if a.colectie and a.colectie not in bpy.data.collections:
    raise SystemExit(f"Colecția {a.colectie!r} nu există. Sunt: {[c.name for c in bpy.data.collections]}")
sursa = bpy.data.collections[a.colectie].all_objects if a.colectie else bpy.context.scene.objects
GEOMETRIE = {"MESH", "CURVE", "SURFACE", "FONT", "META"}
obiecte = [o for o in sursa if o.type in GEOMETRIE and not o.hide_render]
if not obiecte:
    raise SystemExit("Nimic de exportat: nu există obiecte cu geometrie care se randează.")

erori, avertismente, total = [], [], 0
graf = bpy.context.evaluated_depsgraph_get()
for o in obiecte:
    evaluat = o.evaluated_get(graf)
    mesh = evaluat.to_mesh()
    n = len(mesh.loop_triangles) if mesh else 0
    evaluat.to_mesh_clear()
    total += n
    print(f"  {o.name}: {n} triunghiuri")
    if any(abs(s - 1) > 1e-4 for s in o.scale):
        avertismente.append(f"{o.name}: scara nu e aplicată {tuple(round(s, 3) for s in o.scale)} (Ctrl+A, Scale)")
    if not any(s.material for s in o.material_slots):
        avertismente.append(f"{o.name}: fără material, iese alb")
if total > a.triunghiuri:
    erori.append(f"{total} triunghiuri, bugetul e {a.triunghiuri}")

# Exportatorul înțelege doar Principled BSDF cu valori sau imagini. Nodurile procedurale se pierd fără eroare.
PROCEDURALE = {"TEX_NOISE", "TEX_VORONOI", "TEX_WAVE", "TEX_MAGIC", "TEX_GRADIENT", "TEX_BRICK", "TEX_CHECKER", "TEX_WHITE_NOISE", "TEX_GABOR", "VALTORGB"}
materiale = {s.material for o in obiecte for s in o.material_slots if s.material}
imagini = set()
for m in materiale:
    noduri = list(m.node_tree.nodes) if m.node_tree else []
    folosite = sorted({n.type for n in noduri if n.type in PROCEDURALE and any(i.is_linked for i in n.outputs)})
    if folosite:
        erori.append(f"material {m.name}: {', '.join(folosite)} nu există în glTF; le coci în textură (bake)")
    if not any(n.type == "BSDF_PRINCIPLED" for n in noduri):
        avertismente.append(f"material {m.name}: fără Principled BSDF")
    imagini |= {n.image for n in noduri if n.type == "TEX_IMAGE" and n.image}
for i in imagini:
    if max(i.size) > a.textura:
        avertismente.append(f"imagine {i.name}: {i.size[0]}x{i.size[1]}, peste {a.textura}")
    if i.source == "FILE" and not i.packed_file and not os.path.exists(bpy.path.abspath(i.filepath)):
        erori.append(f"imagine {i.name}: lipsește de pe disc")

print(f"TOTAL: {len(obiecte)} obiecte, {total} triunghiuri, {len(materiale)} materiale, {len(imagini)} imagini")
for x in avertismente:
    print("ATENTIE:", x)
if erori:
    raise SystemExit("OPRIT:\n- " + "\n- ".join(erori))

# Selecția alege ce iese; luminile și camera se refac în three.js, unde costă altfel.
for o in bpy.context.view_layer.objects:
    o.select_set(False)
for o in obiecte:
    parinte = o
    while parinte:  # și părinții goi, altfel se pierd poziția și animația lor
        parinte.select_set(True)
        parinte = parinte.parent
iesire = os.path.abspath(a.iesire)
os.makedirs(os.path.dirname(iesire), exist_ok=True)
are_forme = any(o.type == "MESH" and o.data.shape_keys for o in obiecte)
if are_forme:
    print("ATENTIE: există shape keys, deci modificatorii NU se aplică la export")
bpy.ops.export_scene.gltf(
    filepath=iesire, export_format="GLB", use_selection=True, export_yup=True,
    export_apply=not are_forme, export_animations=True, export_cameras=False, export_lights=False,
)
print(f"SCRIS: {iesire}, {os.path.getsize(iesire) / 1024:.0f} KB")
