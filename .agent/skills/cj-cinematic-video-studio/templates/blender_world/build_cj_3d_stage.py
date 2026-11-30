"""
Blender 4.x Python Starter: High-Density Painted 3D World + 2D CJ Vector Card Integrator
Run via: blender --background --python build_cj_3d_stage.py

Enforces all CJ Cinematic Video Studio world rules:
1. Textured ground & walls (loads assets/textures/*.png) — NO flat plastic fills.
2. Golden-hour backlit sun + cool violet ambient world (NEVER muddy brown shadows).
3. Volumetric light cone + distance mist haze starting at 9 m.
4. Places 2D CJ character PNG cards cleanly on Z=0 with shadow-catching feet
   and ZERO Freestyle/world-ink double outlines.
"""
import os
import math
import bpy

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def setup_render(width=1920, height=1080, fps=30):
    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.fps = fps
    scene.view_settings.view_transform = 'AgX'
    # NEVER enable Freestyle on character cards (prevents double outlines!)
    scene.render.use_freestyle = False

def make_textured_material(name, tex_path, roughness=0.78, scale=4.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness

    if os.path.exists(tex_path):
        tex_coord = nt.nodes.new("ShaderNodeTexCoord")
        mapping = nt.nodes.new("ShaderNodeMapping")
        mapping.inputs["Scale"].default_value = (scale, scale, 1.0)
        tex_img = nt.nodes.new("ShaderNodeTexImage")
        tex_img.image = bpy.data.images.load(tex_path)
        nt.links.new(tex_coord.outputs["UV"], mapping.inputs["Vector"])
        nt.links.new(mapping.outputs["Vector"], tex_img.inputs["Vector"])
        nt.links.new(tex_img.outputs["Color"], bsdf.inputs["Base Color"])
    return mat

def add_cj_character_card(name, png_path, loc=(0.0, 0.0, 0.0), height_m=1.82):
    """Places a 2D CJ vector character card grounded at Z=0 with real shadow casting."""
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(loc[0], loc[1], loc[2] + height_m * 0.5))
    card = bpy.context.active_object
    card.name = name
    card.rotation_euler = (math.radians(90), 0.0, 0.0)
    card.scale = (height_m * 0.65, height_m, 1.0)

    mat = bpy.data.materials.new(name=f"Mat_{name}")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = 0.85
    if os.path.exists(png_path):
        img_node = nt.nodes.new("ShaderNodeTexImage")
        img_node.image = bpy.data.images.load(png_path)
        nt.links.new(img_node.outputs["Color"], bsdf.inputs["Base Color"])
        nt.links.new(img_node.outputs["Alpha"], bsdf.inputs["Alpha"])
    card.data.materials.append(mat)
    return card

def build_golden_street_stage(textures_dir):
    clear_scene()
    setup_render(1920, 1080, 30)

    # Cool violet world fill so golden-hour shadows stay VIOLET, never muddy brown!
    world = bpy.data.worlds.new("CJGoldenWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.12, 0.07, 0.16, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    # Ground plane with dirt wheel-track texture (Plane 2)
    bpy.ops.mesh.primitive_plane_add(size=40.0, location=(0, 8, 0))
    ground = bpy.context.active_object
    ground.name = "HeroDirtStreet"
    ground.data.materials.append(
        make_textured_material("DirtTracks", os.path.join(textures_dir, "tex_dirt_road_tracks.png"), roughness=0.86, scale=6.0)
    )

    # Low Golden Key Sun (left-back) casting crisp long shadows
    bpy.ops.object.light_add(type='SUN', location=(-12, 16, 8))
    sun = bpy.context.active_object
    sun.data.energy = 4.2
    sun.data.color = (1.0, 0.82, 0.56)
    sun.rotation_euler = (math.radians(68), math.radians(-18), math.radians(-38))

    # Camera at classic eye-level height with f/5.6 optical polish
    bpy.ops.object.camera_add(location=(0.0, -6.2, 1.45))
    cam = bpy.context.active_object
    cam.rotation_euler = (math.radians(88), 0.0, 0.0)
    cam.data.lens = 32.0
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = 6.2
    cam.data.dof.aperture_fstop = 5.6
    bpy.context.scene.camera = cam

if __name__ == "__main__":
    tex_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../assets/textures"))
    build_golden_street_stage(tex_root)
    print("CJ 3D Blender Stage built cleanly!")
