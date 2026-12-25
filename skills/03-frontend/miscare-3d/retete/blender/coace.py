# Coace materialele unei colecții (culoare, rugozitate, metal, relief) într-un singur set de texturi și un singur material.
# Scrie alt fișier .blend; originalul rămâne neatins.
# blender -b model.blend --python-exit-code 1 --python coace.py -- model-web.blend --colectie Web [--latura 1024]
import argparse
import os
import sys

import bpy

p = argparse.ArgumentParser(prog="coace.py")
p.add_argument("iesire")
p.add_argument("--colectie", required=True)
p.add_argument("--latura", type=int, default=1024)
p.add_argument("--mostre", type=int, default=16)
a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])

if os.path.abspath(a.iesire) == os.path.abspath(bpy.data.filepath):
    raise SystemExit("Ieșirea e chiar originalul. Alege alt nume.")
if a.colectie not in bpy.data.collections:
    raise SystemExit(f"Colecția {a.colectie!r} nu există. Sunt: {[c.name for c in bpy.data.collections]}")
scena = bpy.context.scene
strat = bpy.context.view_layer


def alege(obiecte):
    for o in strat.objects:
        o.select_set(o in obiecte)
    strat.objects.active = obiecte[0]


# 1. Totul devine mesh, cu modificatorii aplicați și date proprii.
obiecte = [o for o in bpy.data.collections[a.colectie].all_objects if o.type in {"MESH", "CURVE", "SURFACE", "FONT", "META"} and not o.hide_render]
if not obiecte:
    raise SystemExit("Colecția nu are obiecte cu geometrie.")
if any(o.type == "MESH" and o.data.shape_keys for o in obiecte):
    raise SystemExit("Există shape keys: conversia le-ar pierde. Coci manual obiectele acelea.")
alege(obiecte)
bpy.ops.object.make_single_user(object=True, obdata=True, material=False, animation=False)
bpy.ops.object.convert(target="MESH")
obiecte = list(bpy.context.selected_objects)

# 2. Un singur strat UV, împărțit între toate obiectele.
for o in obiecte:
    if not any(s.material for s in o.material_slots):
        raise SystemExit(f"{o.name}: fără material.")
    uv = o.data.uv_layers.get("Web") or o.data.uv_layers.new(name="Web")
    o.data.uv_layers.active = uv
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.01)
bpy.ops.object.mode_set(mode="OBJECT")

# 3. Fiecare canal trece printr-un nod Emission: merge la fel pentru metal, sticlă și ceramică, fără lumini.
scena.render.engine = "CYCLES"
scena.cycles.samples = a.mostre
scena.render.bake.margin = 8
materiale = {s.material for o in obiecte for s in o.material_slots if s.material}
parti = {}
for m in materiale:
    arbore = m.node_tree
    bsdf = next((n for n in arbore.nodes if n.type == "BSDF_PRINCIPLED"), None)
    iesire_mat = arbore.get_output_node("CYCLES")
    if not bsdf or not iesire_mat:
        raise SystemExit(f"material {m.name}: are nevoie de Principled BSDF.")
    if bsdf.inputs["Transmission Weight"].default_value > 0 or bsdf.inputs["Alpha"].default_value < 1:
        print(f"ATENTIE: {m.name} e transparent; transparența nu se coace, o refaci în three.js")
    if bsdf.inputs["Emission Strength"].default_value > 0:
        print(f"ATENTIE: {m.name} emite lumină; emisia nu se coace, o refaci în three.js")
    parti[m] = (arbore, bsdf, iesire_mat, arbore.nodes.new("ShaderNodeEmission"), arbore.nodes.new("ShaderNodeTexImage"))


def coace(nume, tip, culoare):
    img = bpy.data.images.new(f"web-{nume}", a.latura, a.latura, alpha=False)
    img.colorspace_settings.name = "sRGB" if culoare else "Non-Color"
    for arbore, bsdf, iesire_mat, emisie, nod in parti.values():
        nod.image = img
        arbore.nodes.active = nod
        if tip == "NORMAL":
            arbore.links.new(bsdf.outputs[0], iesire_mat.inputs["Surface"])
            continue
        intrare = bsdf.inputs[nume]
        for leg in list(emisie.inputs["Color"].links):
            arbore.links.remove(leg)
        if intrare.is_linked:
            arbore.links.new(intrare.links[0].from_socket, emisie.inputs["Color"])
        else:
            v = intrare.default_value
            emisie.inputs["Color"].default_value = tuple(v) if culoare else (v, v, v, 1)
        arbore.links.new(emisie.outputs[0], iesire_mat.inputs["Surface"])
    alege(obiecte)
    bpy.ops.object.bake(type=tip)
    img.pack()
    print("COPT:", img.name, f"{a.latura}x{a.latura}")
    return img


are_relief = any(x[1].inputs["Normal"].is_linked for x in parti.values())
culoare = coace("Base Color", "EMIT", True)
rugozitate = coace("Roughness", "EMIT", False)
metal = coace("Metallic", "EMIT", False)
relief = coace("Normal", "NORMAL", False) if are_relief else None

# 4. Un material nou, doar cu imagini: exact ce înțelege exportatorul glTF.
final = bpy.data.materials.new("Web")
if not final.node_tree:
    final.use_nodes = True  # înainte de Blender 6; după aceea nodurile există mereu
arbore = final.node_tree
bsdf = next(n for n in arbore.nodes if n.type == "BSDF_PRINCIPLED")
for img, intrare in ((culoare, "Base Color"), (rugozitate, "Roughness"), (metal, "Metallic")):
    nod = arbore.nodes.new("ShaderNodeTexImage")
    nod.image = img
    arbore.links.new(nod.outputs["Color"], bsdf.inputs[intrare])
if relief:
    nod, harta = arbore.nodes.new("ShaderNodeTexImage"), arbore.nodes.new("ShaderNodeNormalMap")
    nod.image = relief
    arbore.links.new(nod.outputs["Color"], harta.inputs["Color"])
    arbore.links.new(harta.outputs["Normal"], bsdf.inputs["Normal"])
for o in obiecte:
    o.data.materials.clear()
    o.data.materials.append(final)
    for uv in [u for u in o.data.uv_layers if u.name != "Web"]:
        o.data.uv_layers.remove(uv)

bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.iesire), copy=True)
print(f"SCRIS: {os.path.abspath(a.iesire)}, {len(obiecte)} obiecte, 1 material")
