# Three.js High-Density World + 2D CJ Rim-Sheen Card Bridge

Use this starter kit when you want true 3D perspective camera glides (deep streets, mine tunnels, rolling hills, interiors) paired with razor-sharp 2D CJ vector characters rendered on alpha-transparent planes with a live directional inner rim-sheen shader.

## Key Rules Enforced Here
1. **Painted Seamless Textures:** Loads `assets/textures/tex_*.png` with repeating UVs so ground and walls never look like flat untextured plastic.
2. **Aerial Distance Haze:** `THREE.Fog(horizonHex, 10, 48)` fades far mountains and skyline silhouettes naturally without black outlines.
3. **2D CJ Card Rim Shader (`cj_card_rim_shader.glsl.js`):** Automatically samples your CJ character alpha PNG, shifts its alpha mask away from `uLightDir` to detect the exact inner lit contour, and paints a crisp silky specular rim-sheen strictly INSIDE the character's dark ink outline!
