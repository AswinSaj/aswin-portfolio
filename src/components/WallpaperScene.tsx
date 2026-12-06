import { useEffect, useMemo, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createFallbackWallpaperTexture,
  detectSoftwareWebGL,
  loadCleanWallpaperTexture,
} from '../utils/webgl';

interface WallpaperSceneProps {
  brightness?: number;
}

function SceneEnvironment() {
  const { gl, scene, invalidate } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();
    invalidate();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene, invalidate]);

  return null;
}

function WallpaperPlane({ brightness = 1 }: { brightness?: number }) {
  const { gl, viewport, invalidate } = useThree();

  const fallbackTexture = useMemo(() => createFallbackWallpaperTexture(), []);
  const [texture, setTexture] = useState<THREE.CanvasTexture>(fallbackTexture);

  useEffect(() => {
    let active = true;
    const maxAniso = gl.capabilities.getMaxAnisotropy();

    loadCleanWallpaperTexture(maxAniso)
      .then((cleanTex) => {
        if (!active) {
          cleanTex.dispose();
          return;
        }
        setTexture(cleanTex);
        invalidate();
      })
      .catch(() => {
        // Keep procedural fallback texture if image load fails
      });

    return () => {
      active = false;
    };
  }, [gl, invalidate]);

  useEffect(() => {
    invalidate();
  }, [brightness, viewport.width, viewport.height, invalidate]);

  useEffect(() => {
    return () => {
      fallbackTexture.dispose();
    };
  }, [fallbackTexture]);

  useEffect(() => {
    return () => {
      if (texture !== fallbackTexture) {
        texture.dispose();
      }
    };
  }, [texture, fallbackTexture]);

  // Scale 1920x1080 single quad to fill the viewport cleanly without edge gaps
  const planeScale = useMemo<[number, number, number]>(() => {
    const overscan = 1.01;
    if (viewport.aspect >= 1.45) {
      return [
        (viewport.width / 1920) * overscan,
        (viewport.height / 1080) * overscan,
        1,
      ];
    }
    const uniformCover =
      Math.max(viewport.width / 1920, viewport.height / 1080) * overscan;
    return [uniformCover, uniformCover, 1];
  }, [viewport.aspect, viewport.height, viewport.width]);

  return (
    <mesh
      scale={planeScale}
      position={[0, 0, 0]}
      rotation={[0, 0, 0]}
      frustumCulled={true}
    >
      <planeGeometry args={[1920, 1080, 1, 1]} />
      <meshStandardMaterial
        map={texture}
        emissiveMap={texture}
        emissive="#FFFFFF"
        emissiveIntensity={0.22 * brightness}
        roughness={0.1}
        metalness={0.05}
        envMapIntensity={0.35}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function WallpaperScene({ brightness = 1 }: WallpaperSceneProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const [contextLost, setContextLost] = useState(false);

  return (
    <div
      className="fixed inset-0 z-0 h-full w-full overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #FF5722 0%, #E91E63 26%, #9C27B0 52%, #3F51B5 76%, #2E7D32 100%)',
      }}
    >
      {!contextLost ? (
        <Canvas
          frameloop="demand"
          shadows={false}
          dpr={isSoftwareGl ? 1 : [1, 2]}
          gl={{
            antialias: !isSoftwareGl,
            preserveDrawingBuffer: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.NoToneMapping,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
            canvas.addEventListener(
              'webglcontextrestored',
              handleRestored,
              false,
            );
          }}
        >
          <PerspectiveCamera
            makeDefault
            position={[0, 0, 5]}
            fov={27}
            near={0.1}
            far={1000}
          />
          <SceneEnvironment />
          <ambientLight color="#FFFFFF" intensity={0.5 * brightness} />
          <directionalLight
            color="#FFFFFF"
            intensity={0.8 * brightness}
            position={[-6, 6, 5]}
          />
          <pointLight
            color="#FFFFFF"
            intensity={0.3 * brightness}
            position={[5, 5, 5]}
            decay={0}
          />
          <WallpaperPlane brightness={brightness} />
        </Canvas>
      ) : (
        <img
          src="/assets/aistudio/image_cdc12a5c.png"
          alt="macOS desktop wallpaper"
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
}
