import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Rakhi3DModelProps {
  isTying?: boolean;
  tieProgress?: number; // 0 to 1
  isTied?: boolean;
}

export const Rakhi3DModel = ({ isTying = false, tieProgress = 0, isTied = false }: Rakhi3DModelProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreGemRef = useRef<THREE.Mesh>(null);
  const haloRingRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    if (!isTied) {
      // Floating gently in ceremony space
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.08 + (isTying ? -tieProgress * 0.3 : 0);
      groupRef.current.rotation.y = t * 0.4 + (isTying ? tieProgress * Math.PI * 2 : 0);
      groupRef.current.rotation.z = Math.sin(t * 0.8) * 0.05;
    } else {
      // Tied state on wrist position
      groupRef.current.position.y = -0.15;
      groupRef.current.rotation.y = Math.PI * 0.2 + Math.sin(t * 0.5) * 0.04;
      groupRef.current.rotation.x = 0.2;
    }

    if (coreGemRef.current) {
      const pulse = Math.sin(t * 3) * 0.15 + 0.95 + tieProgress * 0.3;
      coreGemRef.current.scale.set(pulse, pulse, pulse);
    }

    if (haloRingRef.current) {
      haloRingRef.current.rotation.z = -t * 0.6;
    }
  });

  return (
    <group ref={groupRef} scale={1.1}>
      {/* Central Golden Filigree Disc */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.72, 0.08, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Braided Crimson Outer Ring */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.74, 0.09, 16, 48]} />
        <meshStandardMaterial
          color="#8b1e2a"
          roughness={0.6}
        />
      </mesh>

      {/* Golden Bead Accents around disc */}
      {[...Array(12)].map((_, i) => {
        const ang = (i / 12) * Math.PI * 2;
        const x = Math.cos(ang) * 0.62;
        const y = Math.sin(ang) * 0.62;
        return (
          <mesh key={i} position={[x, y, 0.05]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color="#fff2a3" metalness={0.95} roughness={0.2} />
          </mesh>
        );
      })}

      {/* Faceted Central Emerald Gemstone */}
      <mesh ref={coreGemRef} position={[0, 0, 0.08]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00aa55"
          emissiveIntensity={isTied ? 1.5 : 0.8 + tieProgress * 1.2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Glowing Rune Halo Ring */}
      <mesh ref={haloRingRef} position={[0, 0, -0.02]}>
        <ringGeometry args={[0.85, 0.95, 32]} />
        <meshBasicMaterial
          color="#ffd700"
          transparent
          opacity={0.6 + tieProgress * 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Left Silk Thread Ribbons */}
      <mesh position={[-1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.028, 0.035, 1.4, 12]} />
        <meshStandardMaterial color="#c41e3a" roughness={0.5} />
      </mesh>
      <mesh position={[-1.4, 0.04, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.022, 1.35, 12]} />
        <meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Right Silk Thread Ribbons */}
      <mesh position={[1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.028, 1.4, 12]} />
        <meshStandardMaterial color="#c41e3a" roughness={0.5} />
      </mesh>
      <mesh position={[1.4, -0.04, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.018, 1.35, 12]} />
        <meshStandardMaterial color="#ffd700" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Thread Beads (Gold + Pearl) */}
      <mesh position={[-0.95, 0, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ffd700" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.15, 0, 0]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#f0ede6" roughness={0.3} />
      </mesh>
      <mesh position={[0.95, 0, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#ffd700" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[1.15, 0, 0]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#f0ede6" roughness={0.3} />
      </mesh>

      {/* Point light emitted by the Rakhi */}
      <pointLight
        position={[0, 0, 0.4]}
        color="#00ff88"
        intensity={isTied ? 2.5 : 1.2 + tieProgress * 2.0}
        distance={3.5}
        decay={2}
      />
    </group>
  );
};
