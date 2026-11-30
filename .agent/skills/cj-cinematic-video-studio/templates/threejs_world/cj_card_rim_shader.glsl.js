/**
 * Custom GLSL Shader for 2D CJ Vector Cards inside 3D Three.js Worlds.
 * Keeps CJ's dark ink outline sharp while adding Yasseruto-style clipped inner rim-sheen
 * synced dynamically to the 3D scene's primary key light!
 */
export const cjCardVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const cjCardFragmentShader = `
  uniform sampler2D uCharTex;
  uniform vec3 uRimColor;
  uniform float uRimStrength;
  uniform vec2 uLightDir2D;      // e.g. vec2(-1.0, 0.25) for keyLightSide='left'
  uniform float uRimWidthUV;     // e.g. 0.0085
  uniform vec3 uAmbientTint;     // Matches scene lighting mood (night/golden/lamp)
  varying vec2 vUv;

  void main() {
    vec4 base = texture2D(uCharTex, vUv);
    if (base.a < 0.08) discard;

    // Detect inner edge facing the light by checking alpha slightly toward the light source
    vec2 sampleUv = vUv + normalize(uLightDir2D) * uRimWidthUV;
    float neighborAlpha = texture2D(uCharTex, sampleUv).a;
    float innerEdgeMask = clamp((base.a - neighborAlpha) * 2.4, 0.0, 1.0);

    // Protect dark outer CJ ink lines (luminance < 0.14) so ink stays crisp on top!
    float luma = dot(base.rgb, vec3(0.299, 0.587, 0.114));
    float notInk = smoothstep(0.08, 0.22, luma);

    // Apply subtle scene ambient tint + silky inner specular rim-sheen
    vec3 litColor = base.rgb * uAmbientTint;
    litColor = mix(litColor, uRimColor, innerEdgeMask * notInk * uRimStrength);

    gl_FragColor = vec4(litColor, base.a);
  }
`;
