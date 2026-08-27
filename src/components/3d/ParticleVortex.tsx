import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleVortexProps {
  count?: number;
  mode?: 'gold' | 'emerald' | 'cosmic' | 'ceremony';
  intensity?: number;
}

export const ParticleVortex = ({ count = 350, mode = 'gold', intensity = 1.0 }: ParticleVortexProps) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors, speeds, initialAngles, radii] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const ang = new Float32Array(count);
    const rad = new Float32Array(count);

    const color1 = mode === 'emerald' ? new THREE.Color('#00ff88') : mode === 'cosmic' ? new THREE.Color('#64b5f6') : new THREE.Color('#ffd700');
    const color2 = mode === 'emerald' ? new THREE.Color('#2a623d') : mode === 'cosmic' ? new THREE.Color('#ba68c8') : new THREE.Color('#ff8800');

    for (let i = 0; i < count; i++) {
      const r = 0.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6;

      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;

      const lerpedColor = color1.clone().lerp(color2, Math.random());
      col[i * 3] = lerpedColor.r;
      col[i * 3 + 1] = lerpedColor.g;
      col[i * 3 + 2] = lerpedColor.b;

      spd[i] = (0.2 + Math.random() * 0.8) * (Math.random() > 0.5 ? 1 : -1);
      ang[i] = theta;
      rad[i] = r;
    }

    return [pos, col, spd, ang, rad];
  }, [count, mode]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime() * (1 + intensity * 0.8);
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const currentAng = initialAngles[i] + t * speeds[i] * 0.4;
      const r = radii[i] + Math.sin(t + i) * 0.15;

      array[idx] = Math.cos(currentAng) * r;
      array[idx + 1] += Math.sin(t * 0.5 + i) * 0.003;
      array[idx + 2] = Math.sin(currentAng) * r;

      if (array[idx + 1] > 3) array[idx + 1] = -3;
      if (array[idx + 1] < -3) array[idx + 1] = 3;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05 * (0.8 + intensity * 0.4)}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};
