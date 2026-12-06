import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { detectSoftwareWebGL } from '../../utils/webgl';

export type ControlCenterPanelKey =
  | 'wifi'
  | 'bluetooth'
  | 'airdrop'
  | 'music'
  | 'stage'
  | 'mirror'
  | 'appearance'
  | 'screenshot'
  | 'focus'
  | 'display'
  | 'sound'
  | null;

interface ControlCenterScene3DProps {
  hoveredPanel: ControlCenterPanelKey;
  reducedMotion: boolean;
  albumArtUrl: string;
}

function SceneEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

function createGlassSurfaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#8BA6C4');
    grad.addColorStop(0.55, '#7391B4');
    grad.addColorStop(1, '#5D80AB');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function UnifiedGlassBackdrop({
  hoveredPanel,
  reducedMotion,
}: {
  hoveredPanel: ControlCenterPanelKey;
  reducedMotion: boolean;
}) {
  const { viewport } = useThree();
  const lightRef = useRef<THREE.PointLight>(null);
  const surfaceTex = useMemo(() => createGlassSurfaceTexture(), []);

  useEffect(() => {
    return () => {
      surfaceTex.dispose();
    };
  }, [surfaceTex]);

  useFrame(({ clock }) => {
    if (!lightRef.current || reducedMotion) return;
    const t = clock.getElapsedTime() * 0.5;
    lightRef.current.position.x = Math.sin(t) * 2.0 + (hoveredPanel ? 0.4 : 0);
    lightRef.current.position.y = Math.cos(t * 0.8) * 1.5;
  });

  // Positioned at z = 0 so viewport.width x viewport.height covers 100% edge-to-edge with zero border gap
  return (
    <>
      <pointLight
        ref={lightRef}
        color="#FFFFFF"
        intensity={0.25}
        position={[1.5, 1.5, 4.5]}
        decay={0}
      />
      <mesh
        position={[0, 0, 0]}
        scale={[viewport.width * 1.1, viewport.height * 1.1, 1]}
      >
        <planeGeometry args={[1, 1, 1, 1]} />
        <meshStandardMaterial
          map={surfaceTex}
          emissiveMap={surfaceTex}
          emissive="#FFFFFF"
          emissiveIntensity={0.14}
          roughness={0.2}
          metalness={0}
          envMapIntensity={0.6}
          transparent
          opacity={0.36}
        />
      </mesh>
    </>
  );
}

export function ControlCenterScene3D({
  hoveredPanel,
  reducedMotion,
}: ControlCenterScene3DProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden rounded-[28px]"
    >
      <Canvas
        className="block h-full w-full"
        style={{ width: '100%', height: '100%', display: 'block' }}
        shadows={false}
        dpr={isSoftwareGl ? 1 : [1, 2]}
        gl={{
          alpha: true,
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.NoToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const onRestored = () => setContextLost(false);
          canvas.addEventListener('webglcontextlost', onLost, false);
          canvas.addEventListener('webglcontextrestored', onRestored, false);
        }}
      >
        <PerspectiveCamera
          makeDefault
          position={[0, 0, 5]}
          fov={35}
          near={0.1}
          far={1000}
        />
        <SceneEnvironment />
        <ambientLight color="#FFFFFF" intensity={0.7} />
        <UnifiedGlassBackdrop
          hoveredPanel={hoveredPanel}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
