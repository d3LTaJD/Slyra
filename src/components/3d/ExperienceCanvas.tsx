import { Canvas } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import type { SceneId } from '../../types';
import { FloatingCandles } from './FloatingCandles';
import { ParticleVortex } from './ParticleVortex';
import { Rakhi3DModel } from './Rakhi3DModel';
import { StarConstellation3D } from './StarConstellation3D';

interface ExperienceCanvasProps {
  currentScene: SceneId;
  holdProgress?: number;
  isRakhiTied?: boolean;
  constellationProgress?: number;
  onStarClick?: (index: number) => void;
}

export const ExperienceCanvas = ({
  currentScene,
  holdProgress = 0,
  isRakhiTied = false,
  constellationProgress = 1,
  onStarClick,
}: ExperienceCanvasProps) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      <Canvas
        className="w-full h-full"
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 4.5]} fov={55} />
        
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 4]} intensity={0.9} color="#ffd700" />
        <directionalLight position={[-3, -2, 2]} intensity={0.5} color="#00ff88" />

        {/* Global Floating Stardust */}
        {currentScene !== 'LOADING' && (
          <ParticleVortex
            count={currentScene === 'RAKHI_CEREMONY' ? 450 : 220}
            mode={
              currentScene === 'CONSTELLATION' || currentScene === 'WISH'
                ? 'cosmic'
                : currentScene === 'GREAT_HALL' || currentScene === 'CASTLE_ENTRANCE'
                ? 'emerald'
                : 'gold'
            }
            intensity={currentScene === 'RAKHI_CEREMONY' ? 1 + holdProgress * 1.5 : 1}
          />
        )}

        {/* Great Hall Scene Floating Candles */}
        {currentScene === 'GREAT_HALL' && (
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
            <FloatingCandles count={32} />
          </Float>
        )}

        {/* Rakhi Ceremony 3D Sacred Thread */}
        {currentScene === 'RAKHI_CEREMONY' && (
          <group position={[0, 0.4, 0]}>
            <Rakhi3DModel
              isTying={holdProgress > 0.1 && !isRakhiTied}
              tieProgress={holdProgress}
              isTied={isRakhiTied}
            />
          </group>
        )}

        {/* Gemini Constellation Scene */}
        {(currentScene === 'CONSTELLATION' || currentScene === 'WISH') && (
          <group position={[0, 0.2, 0]}>
            <StarConstellation3D
              progress={constellationProgress}
              onStarClick={onStarClick}
            />
          </group>
        )}
      </Canvas>
    </div>
  );
};
