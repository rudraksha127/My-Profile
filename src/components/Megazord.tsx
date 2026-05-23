"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, RoundedBox, Float } from "@react-three/drei";
import { Bloom, ChromaticAberration, Noise, Vignette, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { useMousePosition, useInView } from "@/hooks/useCustomHooks";

function MegazordMesh() {
  const meshRef = useRef<THREE.Group>(null);
  const visorRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const mousePos = useMousePosition();
  const targetRot = useRef({ x: 0, y: 0 });

  // Convert mouse to 3D rotation
  useFrame((state) => {
    if (!meshRef.current) return;

    // Idle rotation
    meshRef.current.rotation.y += 0.003;

    // Mouse lean
    const targetX = (mousePos.x / window.innerWidth - 0.5) * 0.3;
    const targetY = (mousePos.y / window.innerHeight - 0.5) * -0.3;

    targetRot.current.x += (targetY - targetRot.current.x) * 0.05;
    targetRot.current.y += (targetX - targetRot.current.y) * 0.05;

    meshRef.current.rotation.x = targetRot.current.x;
    meshRef.current.rotation.y += targetRot.current.y * 0.01;

    // Visor flicker
    if (visorRef.current) {
      const material = visorRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
    }
  });

  return (
    <group ref={meshRef} position={[0, -0.5, 0]}>
      {/* HEAD */}
      <Float speed={1.5} rotationIntensity={0.02} floatIntensity={0.1}>
        <mesh position={[0, 3.2, 0]} castShadow>
          <cylinderGeometry args={[1.2, 1.5, 1.8, 16]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#ff0000"
            emissiveIntensity={0.3}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
        {/* Head wireframe overlay */}
        <mesh position={[0, 3.2, 0]} scale={1.02}>
          <cylinderGeometry args={[1.2, 1.5, 1.8, 16]} />
          <meshBasicMaterial wireframe color="#ff4444" transparent opacity={0.15} />
        </mesh>

        {/* VISOR */}
        <mesh ref={visorRef} position={[0, 3.0, 1.0]}>
          <planeGeometry args={[1.6, 0.5]} />
          <meshStandardMaterial
            color="#ff0000"
            emissive="#ff0000"
            emissiveIntensity={0.8}
            transparent
            opacity={0.85}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
        {/* Visor glare */}
        <mesh position={[0, 3.05, 1.02]}>
          <planeGeometry args={[1.2, 0.15]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
        </mesh>

        {/* Helmet fins */}
        <mesh position={[-0.5, 3.8, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.08, 0.6, 0.3]} />
          <meshStandardMaterial color="#ff4500" emissive="#ff4400" emissiveIntensity={0.2} metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.5, 3.8, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.08, 0.6, 0.3]} />
          <meshStandardMaterial color="#ff4500" emissive="#ff4400" emissiveIntensity={0.2} metalness={0.8} roughness={0.3} />
        </mesh>
      </Float>

      {/* NECK */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 0.4, 8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* CHEST / BODY */}
      <RoundedBox position={[0, 1.0, 0]} args={[2.8, 2.2, 1.5]} radius={0.15}>
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.8}
          roughness={0.2}
          emissive="#dc2626"
          emissiveIntensity={0.08}
        />
      </RoundedBox>

      {/* Chest diamond/star */}
      <mesh position={[0, 1.2, 0.8]}>
        <planeGeometry args={[0.8, 0.8]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Chest glow ring */}
      <mesh position={[0, 1.2, 0.78]}>
        <ringGeometry args={[0.35, 0.45, 32]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.3} />
      </mesh>

      {/* Belt */}
      <mesh position={[0, 0.0, 0]}>
        <boxGeometry args={[2.5, 0.3, 1.6]} />
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Belt buckle */}
      <mesh position={[0, 0.0, 0.85]}>
        <planeGeometry args={[0.6, 0.4]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* SHOULDERS */}
      <Float speed={1.2} rotationIntensity={0.03} floatIntensity={0.08}>
        {/* Left shoulder */}
        <group position={[-1.8, 2.0, 0]}>
          <mesh rotation={[0, 0, -0.3]}>
            <cylinderGeometry args={[0.6, 0.8, 0.7, 12]} />
            <meshStandardMaterial color="#2563eb" metalness={0.7} roughness={0.3} emissive="#2563eb" emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[0, 0.5, 0]} rotation={[0, 0, -0.3]}>
            <sphereGeometry args={[0.25, 8, 8]} />
            <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={0.2} />
          </mesh>
        </group>

        {/* Right shoulder */}
        <group position={[1.8, 2.0, 0]}>
          <mesh rotation={[0, 0, 0.3]}>
            <cylinderGeometry args={[0.6, 0.8, 0.7, 12]} />
            <meshStandardMaterial color="#dc2626" metalness={0.7} roughness={0.3} emissive="#dc2626" emissiveIntensity={0.1} />
          </mesh>
          <mesh position={[0, 0.5, 0]} rotation={[0, 0, 0.3]}>
            <sphereGeometry args={[0.25, 8, 8]} />
            <meshStandardMaterial color="#f87171" emissive="#f87171" emissiveIntensity={0.2} />
          </mesh>
        </group>
      </Float>

      {/* ARMS */}
      <mesh position={[-1.4, 0.5, 0]} rotation={[0.2, 0, 0.1]}>
        <cylinderGeometry args={[0.25, 0.3, 1.8, 8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[1.4, 0.5, 0]} rotation={[-0.2, 0, -0.1]}>
        <cylinderGeometry args={[0.25, 0.3, 1.8, 8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Fists */}
      <mesh position={[-1.4, -0.4, 0]}>
        <sphereGeometry args={[0.3, 8, 8]} />
        <meshStandardMaterial color="#333" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[1.4, -0.4, 0]}>
        <sphereGeometry args={[0.3, 8, 8]} />
        <meshStandardMaterial color="#333" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* LEGS */}
      <mesh position={[-0.6, -1.4, 0]}>
        <boxGeometry args={[0.7, 1.6, 0.8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0.6, -1.4, 0]}>
        <boxGeometry args={[0.7, 1.6, 0.8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* BOOTS */}
      <mesh position={[-0.6, -2.2, 0.2]}>
        <boxGeometry args={[0.8, 0.4, 1.0]} />
        <meshStandardMaterial color="#dc2626" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0.6, -2.2, 0.2]}>
        <boxGeometry args={[0.8, 0.4, 1.0]} />
        <meshStandardMaterial color="#dc2626" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* KNEE GUARDS */}
      <mesh position={[-0.6, -1.0, 0.5]}>
        <sphereGeometry args={[0.2, 6, 6]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0.6, -1.0, 0.5]}>
        <sphereGeometry args={[0.2, 6, 6]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <fog attach="fog" args={["#000000", 8, 20]} />
      
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#dc2626" intensity={1.5} distance={15} />
      <pointLight position={[-5, -3, 5]} color="#2563eb" intensity={1.2} distance={15} />
      <pointLight position={[0, 0, 8]} color="#ffffff" intensity={0.8} distance={15} />
      <directionalLight position={[2, 5, 3]} intensity={0.5} />
      <pointLight position={[0, 3, 2]} color="#ff4500" intensity={0.5} />
      
      <MegazordMesh />
      
      <Environment preset="night" />
      
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={1.5} mipmapBlur />
        <ChromaticAberration offset={[0.001, 0.001]} />
        <Noise premultiplied opacity={0.035} />
        <Vignette offset={0.4} darkness={0.7} />
      </EffectComposer>
    </>
  );
}

export default function MegazordScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[500px] relative"
      style={{ background: "transparent" }}
    >
      {inView && (
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Scene />
        </Canvas>
      )}
    </div>
  );
}
