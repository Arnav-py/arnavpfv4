import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sparkles, Torus } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Core() {
  const mesh = useRef(null);
  const ring = useRef(null);
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.12;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    if (ring.current) ring.current.rotation.z -= delta * 0.08;
  });
  return (
    <group>
      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.32}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.12, 5]} />
          <MeshDistortMaterial color="#16d9ed" roughness={0.16} metalness={0.72} distort={0.28} speed={1.6} transparent opacity={0.92} />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[1.12, 0.2, -0.38]}>
        <torusGeometry args={[1.55, 0.012, 16, 180]} />
        <meshBasicMaterial color="#8defff" transparent opacity={0.7} />
      </mesh>
      <Torus args={[1.82, 0.006, 8, 160]} rotation={[0.72, 0.9, 0.3]}>
        <meshBasicMaterial color="#3c8da7" transparent opacity={0.55} />
      </Torus>
      <mesh position={[1.48, 0.78, 0.4]} rotation={[0.5, 0.4, 0.2]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#a6f5ff" emissive="#16b9d2" emissiveIntensity={1.8} metalness={0.7} roughness={0.18} />
      </mesh>
      <mesh position={[-1.55, -0.7, -0.25]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#53a8c2" emissive="#08758b" emissiveIntensity={1.1} wireframe />
      </mesh>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 4]} intensity={28} color="#37dff2" />
      <pointLight position={[-3, -2, -3]} intensity={12} color="#2874a0" />
      <Core />
      <Sparkles count={90} scale={5.2} size={1.6} speed={0.18} color="#8defff" opacity={0.65} />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-canvas" aria-label="Animated abstract cyan 3D object">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 36 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
        <Suspense fallback={null}>
          <SceneContent />
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}