import {
  AdaptiveDpr,
  AdaptiveEvents,
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh } from "three";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas
        shadows
        camera={{ position: [0, 0.8, 3], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#050816"]} />

        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        <BackGlow />

        <Environment preset="city" />

        <EnergyOrb />
      </Canvas>
    </div>
  );
}

function BackGlow() {
  return (
    <>
      <fog attach="fog" args={["#050816", 4, 12]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.35}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, -1.2, -2]} intensity={1.2} color="22c55e" />
      <pointLight position={[3, -0.5, -2]} intensity={1.1} color="#8b5cf6" />
    </>
  );
}

function EnergyOrb() {
  const orb = useRef<Mesh | null>(null);
  const ring = useRef<Mesh | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (orb.current) {
      orb.current.rotation.y = t * 0.25;
      orb.current.rotation.x = Math.sin(t * 0.25) * 0.12;
    }
    if (ring.current) {
      ring.current.rotation.z = -t * 0.35;
      ring.current.rotation.x = Math.cos(t * 0.25) * 0.2 + Math.PI / 2;
    }
  });

  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.45} floatIntensity={0.6}>
        <mesh ref={orb} castShadow>
          <icosahedronGeometry args={[1.05, 100]} />
          <MeshDistortMaterial
            distort={0.42}
            speed={1.6}
            color="#5eead4"
            emissiveIntensity={0.6}
            emissive="#22c55e"
            roughness={0.12}
            metalness={0.2}
          />
        </mesh>

        <mesh ref={ring} position={[0, 0, 0]} castShadow>
          <torusGeometry args={[1.45, 0.07, 32, 200]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.8}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      </Float>

      <Sparkles
        count={140}
        speed={0.25}
        opacity={0.55}
        scale={[0.6, 3.5, 6]}
        size={2.2}
        color="#ffffff"
      />
    </group>
  );
}
