import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StarConstellation3DProps {
  progress?: number; // 0 to 1
  onStarClick?: (index: number) => void;
}

export const StarConstellation3D = ({ progress = 1, onStarClick }: StarConstellation3DProps) => {
  const groupRef = useRef<THREE.Group>(null);

  // Gemini Constellation Star Nodes [x, y, z, size, name]
  const constellationStars = useMemo(() => [
    { pos: [-0.9, 1.3, 0], name: 'Castor', size: 0.12, main: true },
    { pos: [0.6, 1.4, 0], name: 'Pollux', size: 0.13, main: true },
    { pos: [-1.1, 0.6, 0], name: 'Mebsuta', size: 0.08, main: false },
    { pos: [0.5, 0.7, 0], name: 'Wasat', size: 0.09, main: false },
    { pos: [-0.7, -0.1, 0], name: 'Propus', size: 0.08, main: false },
    { pos: [0.7, -0.1, 0], name: 'Mekbuda', size: 0.08, main: false },
    { pos: [-0.9, -0.9, 0], name: 'Tejat', size: 0.09, main: false },
    { pos: [0.6, -1.0, 0], name: 'Alhena', size: 0.11, main: true },
    { pos: [-0.2, 0.2, 0], name: 'Twin Bond', size: 0.14, main: true },
  ], []);

  // Constellation connection lines (indices)
  const linePairs = useMemo(() => [
    [0, 2], [2, 4], [4, 6], // Twin 1 body
    [1, 3], [3, 5], [5, 7], // Twin 2 body
    [0, 1], // Twin heads
    [2, 3], // Twin shoulders
    [4, 8], [5, 8], // Center bond connection
  ], []);

  // Background ambient stars
  const backgroundStars = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 180; i++) {
      const x = (Math.random() - 0.5) * 12;
      const y = (Math.random() - 0.5) * 14;
      const z = -2 - Math.random() * 6;
      const size = 0.02 + Math.random() * 0.04;
      arr.push({ pos: [x, y, z] as [number, number, number], size });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.05;
    groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.04;
  });

  return (
    <group ref={groupRef}>
      {/* Background ambient stars */}
      {backgroundStars.map((s, idx) => (
        <mesh key={idx} position={s.pos}>
          <sphereGeometry args={[s.size, 8, 8]} />
          <meshBasicMaterial color="#dbeafe" />
        </mesh>
      ))}

      {/* Constellation Connection Lines */}
      {linePairs.map(([fromIdx, toIdx], idx) => {
        const p1 = new THREE.Vector3(...constellationStars[fromIdx].pos);
        const p2 = new THREE.Vector3(...constellationStars[toIdx].pos);
        const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0x00ffff,
          transparent: true,
          opacity: Math.min(1, progress * 1.3) * 0.75,
        });
        const lineObj = new THREE.Line(lineGeo, lineMat);

        return (
          <primitive key={idx} object={lineObj} />
        );
      })}

      {/* Main Constellation Stars */}
      {constellationStars.map((star, idx) => (
        <group
          key={idx}
          position={star.pos as [number, number, number]}
          onClick={() => onStarClick?.(idx)}
        >
          {/* Core Star */}
          <mesh>
            <sphereGeometry args={[star.size * (0.8 + progress * 0.3), 16, 16]} />
            <meshBasicMaterial color={star.main ? '#ffd700' : '#88e1ff'} />
          </mesh>

          {/* Star Halo Glow */}
          <mesh>
            <sphereGeometry args={[star.size * 2.2, 16, 16]} />
            <meshBasicMaterial
              color={star.main ? '#ffaa00' : '#00aaff'}
              transparent
              opacity={0.35 * progress}
            />
          </mesh>

          {/* Star Point Light for main stars */}
          {star.main && (
            <pointLight
              color="#64b5f6"
              intensity={0.9 * progress}
              distance={2}
              decay={2}
            />
          )}
        </group>
      ))}
    </group>
  );
};
