"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

// Shader material for the waving flag effect
const FlagMaterial = shaderMaterial(
  {
    time: 0,
    color: new THREE.Color("#3A9B9B"),
    logoTexture: null,
  },
  // Vertex shader - handles the waving animation
  `
    uniform float time;
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;
    
    void main() {
      vUv = uv;
      
      // Create more pronounced wave effect
      vec3 pos = position;
      
      // Diagonal wind from top-right to bottom-left
      // Top-right corner (attachment point) is at positive x and positive y
      // Distance from top-right corner determines wave amplitude
      vec2 topRight = vec2(40.0, 25.0);
      float distFromTopRight = distance(vec2(pos.x, pos.y), topRight);
      float maxDist = distance(vec2(-40.0, -25.0), topRight);
      float attachmentFactor = smoothstep(0.0, 0.4, distFromTopRight / maxDist);
      
      // Diagonal direction vector (from top-right to bottom-left)
      vec2 diagonalDir = normalize(vec2(-1.0, -1.0));
      
      // Project position onto diagonal axis
      float diagonalPos = dot(vec2(pos.x, pos.y), diagonalDir);
      
      // Create diagonal waves propagating from top-right to bottom-left (half speed)
      float wave1 = sin(diagonalPos * 0.4 + time * 1.0) * 0.3 * attachmentFactor;
      float wave2 = sin(diagonalPos * 0.6 + time * 1.25) * 0.25 * attachmentFactor;
      float wave3 = sin(diagonalPos * 0.3 + pos.y * 0.2 + time * 0.9) * 0.2 * attachmentFactor;
      
      // Perpendicular waves for more natural fabric movement (half speed)
      vec2 perpDir = normalize(vec2(-1.0, 1.0));
      float perpPos = dot(vec2(pos.x, pos.y), perpDir);
      float perpWave = sin(perpPos * 0.5 + time * 0.75) * 0.15 * attachmentFactor;
      
      // Combine waves
      float waveZ = wave1 + wave2 + wave3 + perpWave;
      
      // Add diagonal flow (wind pushing diagonally) (half speed)
      float flowX = sin(diagonalPos * 0.3 + time * 0.6) * 0.2 * attachmentFactor;
      float flowY = sin(diagonalPos * 0.3 + time * 0.6) * 0.2 * attachmentFactor;
      
      // Apply waves and flow
      pos.z += waveZ;
      pos.x += flowX;
      pos.y += flowY;
      
      // Calculate normal for lighting (diagonal-based) (half speed)
      float waveDeriv = cos(diagonalPos * 0.4 + time * 1.0) * 0.4 * 0.3 * attachmentFactor;
      vec3 tangent1 = normalize(vec3(diagonalDir.x, diagonalDir.y, waveDeriv));
      vec3 tangent2 = normalize(vec3(perpDir.x, perpDir.y, cos(perpPos * 0.5 + time * 0.75) * 0.5 * 0.15 * attachmentFactor));
      vec3 normal = normalize(cross(tangent1, tangent2));
      vNormal = normal;
      
      vPosition = pos;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  // Fragment shader - handles the color and logo
  `
    uniform vec3 color;
    uniform sampler2D logoTexture;
    uniform float time;
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;
    
    void main() {
      vec3 baseColor = color;
      
      // Calculate lighting with normal
      vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
      float NdotL = max(dot(vNormal, lightDir), 0.0);
      
      // Higher ambient to brighten overall flag
      float ambient = 0.8;
      
      // Very strong diffuse for VERY bright highlights
      float diffuse = NdotL * 10.0;
      
      // Add strong specular highlight for extra brightness
      vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
      vec3 halfDir = normalize(lightDir + viewDir);
      float specular = pow(max(dot(vNormal, halfDir), 0.0), 32.0) * 8.0;
      
      // Base lighting - can go very high for highlights
      float baseLighting = ambient + diffuse + specular;
      
      // Less aggressive depth-based shading - keep shadows visible
      float depthShade = vPosition.z * 0.3 + 0.7;
      
      // Add fabric-like variation (half speed)
      float fabric = sin(vUv.x * 20.0 + time * 1.0) * 0.02 + 1.0;
      
      // Add fine diagonal fabric weave texture - light lines from top-right to bottom-left
      // Diagonal direction (top-right to bottom-left)
      float diagonalCoord = (vUv.x - vUv.y) * 0.707; // Normalize diagonal distance
      
      // Add subtle waviness that follows fabric undulation
      float fabricWave = sin(vUv.y * 6.0 + time * 0.2) * 0.1;
      float diagonalWave = sin(vUv.x * 4.0 + time * 0.15) * 0.08;
      
      // Fine diagonal lines with slight distortion following fabric movement
      float lineFreq = 1000.0; // Very fine lines (2x density)
      float diagonalPattern = diagonalCoord + fabricWave * 0.05 + diagonalWave * 0.03;
      
      // Create fine diagonal lines using smooth falloff
      float linePattern = sin(diagonalPattern * lineFreq);
      
      // Make lines lighter (additive) - brighten where lines appear
      // Use smoothstep to create soft, subtle bright lines
      float lineBrightness = smoothstep(0.98, 0.999, abs(linePattern));
      
      // Very subtle brightening effect (lines are light blue, almost white)
      float fabricTexture = 1.0 + lineBrightness * 0.08; // Add 8% brightness for lines
      
      // Apply depth and texture shading
      float shadedLighting = baseLighting * depthShade * fabricTexture;
      
      // High contrast enhancement - VERY bright highlights, dark shadows
      // Remap lighting: shadows go darker, highlights go MUCH brighter
      float contrast = 2.5;
      float lighting = (shadedLighting - 0.5) * contrast + 0.5;
      
      // Clamp to allow VERY bright highlights but keep shadows visible
      lighting = clamp(lighting, 0.4, 6.0);
      
      // Combine all shading
      vec3 finalColor = baseColor * lighting * fabric;
      
      // Add logo texture (centered and scaled)
      vec2 logoUv = (vUv - 0.5) * vec2(2.5, 2.5) + 0.5;
      float logoMask = 0.0;
      if (logoUv.x > 0.0 && logoUv.x < 1.0 && logoUv.y > 0.0 && logoUv.y < 1.0) {
        vec4 logo = texture2D(logoTexture, logoUv);
        // Use alpha channel for logo mask - logo should be black on transparent background
        if (logo.a > 0.75) {
          // For black logo, use alpha channel and darkness detection
          logoMask = logo.a;
          // If logo has color, treat dark pixels as logo
          float logoDarkness = 1.0 - min((logo.r + logo.g + logo.b) / 3.0, 1.0);
          logoMask = max(logoMask, logoDarkness);
          
          // Pure black logo color - completely replace color, no tinting
          vec3 logoColor = vec3(0.10, 0.10, 0.10);
          // Use full logoMask strength to ensure pure black without color bleed
          finalColor = mix(finalColor, logoColor, logoMask * 0.7);
        }
      }
      
      // Add rim lighting for bright edges
      // Completely exclude rim lighting from logo areas to keep it pure black
      float rim = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.5);
      finalColor += rim * vec3(0.4, 0.6, 0.8) * max(lighting - 0.3, 0.0) * (1.0 - logoMask);
      
      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
);

extend({ FlagMaterial });

// Type declaration for custom shader material
type FlagMaterialType = THREE.ShaderMaterial & {
  time: number;
  color: THREE.Color;
  logoTexture: THREE.Texture | null;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      flagMaterial: any;
    }
  }
}

function Flag({ logoTexture }: { logoTexture: THREE.Texture | null }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<FlagMaterialType>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.time = state.clock.elapsedTime;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
      rotation={[0, 0, 0]}
      scale={[1, 1, 1]}
    >
      <planeGeometry args={[80, 50, 120, 75]} />
      {/* @ts-expect-error - flagMaterial is dynamically added by extend() */}
      <flagMaterial
        ref={materialRef}
        color="#3A9B9B"
        logoTexture={logoTexture || new THREE.Texture()}
        time={0}
      />
    </mesh>
  );
}

export default function WavingFlag() {
  const [logoTexture, setLogoTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    // Load PNG logo from public folder
    const loader = new THREE.TextureLoader();
    loader.load(
      "/GuycorpLogo.png",
      (texture) => {
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.format = THREE.RGBAFormat;
        texture.needsUpdate = true;
        setLogoTexture(texture);
      },
      undefined,
      (error) => {
        console.error("Failed to load logo texture:", error);
      }
    );
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas camera={{ position: [0, 0, 15], fov: 65 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={7.0} />
        <directionalLight position={[-3, 3, 5]} intensity={0.6} />
        <directionalLight position={[0, -5, 3]} intensity={0.3} />
        <Flag logoTexture={logoTexture} />
      </Canvas>
    </div>
  );
}
