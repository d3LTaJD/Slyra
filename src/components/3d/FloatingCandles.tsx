import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CandleData {
  position: [number, number, number];
  speed: number;
  offset: number;
  scale: number;
  lightIntensity: number;
}

export const FloatingCandles = ({ count = 28 }: { count?: number }) => {
  const groupRef = useRef<THREE.Group>(null);

  const candles = useMemo(() => {
    const arr: CandleData[] = [];
    for (let i = 0; i < count; i++) {
      const radius = 1.2 + Math.random() * 2.8;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius - 1.5;
      const y = -1.5 + Math.random() * 4.5;
      arr.push({
        position: [x, y, z],
        speed: 0.6 + Math.random() * 0.8,
        offset: Math.random() * Math.PI * 2,
        scale: 0.7 + Math.random() * 0.5,
        lightIntensity: 0.8 + Math.random() * 0.6,
      });
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const c = candles[i];
      if (c) {
        child.position.y = c.position[1] + Math.sin(t * c.speed + c.offset) * 0.25;
        child.rotation.y = Math.sin(t * 0.3 + c.offset) * 0.15;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {candles.map((candle, idx) => (
        <group key={idx} position={candle.position} scale={candle.scale}>
          {/* Candle Body */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.05, 0.45, 12]} />
            <meshStandardMaterial color="#f0e6d2" roughness={0.6} />
          </mesh>
          
          {/* Flame Glow Mesh */}
          <mesh position={[0, 0.26, 0]}>
            <coneGeometry args={[0.035, 0.1, 8]} />
            <meshBasicMaterial color="#ffaa22" />
          </mesh>

          {/* Candle Halo Light */}
          <pointLight
            position={[0, 0.3, 0]}
            color="#ff9900"
            intensity={candle.lightIntensity * 0.8}
            distance={2.5}
            decay={2}
          />
        </group>
      ))}
    </group>
  );
};
