import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { detectSoftwareWebGL } from '../../utils/webgl';
import { WeatherState } from '../shared/PortfolioWidgets';

interface WeatherWidget3DProps {
  reducedMotion: boolean;
  weather: WeatherState;
}

function createWeatherCardTexture(
  weather: WeatherState,
  texWidth: number,
  texHeight: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = texWidth;
  canvas.height = texHeight;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, texWidth * 0.4, texHeight);
    grad.addColorStop(0, '#1E1F24');
    grad.addColorStop(0.55, '#2B2F3A');
    grad.addColorStop(1, '#2B2B2B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, texWidth, texHeight);

    const sf = '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif';
    const padX = Math.round(texWidth * 0.082);
    const scaleY = texHeight / 512;

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `600 38px ${sf}`;
    ctx.fillText(weather.location, padX, Math.round(84 * scaleY), texWidth - padX * 2);

    ctx.font = `300 116px ${sf}`;
    ctx.fillText(`${weather.temp}°`, padX - 2, Math.round(206 * scaleY));

    // Sun or Cloud emblem
    const iconY = Math.round(334 * scaleY);
    if (weather.condition === 'Sunny' || weather.condition === 'Clear') {
      ctx.fillStyle = '#FFD60A';
      ctx.beginPath();
      ctx.arc(padX + 32, iconY, 26, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(padX + 30, iconY + 8, 18, 0, Math.PI * 2);
      ctx.arc(padX + 50, iconY, 22, 0, Math.PI * 2);
      ctx.arc(padX + 70, iconY + 9, 16, 0, Math.PI * 2);
      ctx.fillRect(padX + 30, iconY + 7, 40, 19);
      ctx.fill();
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `500 34px ${sf}`;
    ctx.fillText(weather.condition, padX, Math.round(410 * scaleY));

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = `500 32px ${sf}`;
    ctx.fillText(`H:${weather.high}° L:${weather.low}°`, padX, Math.round(458 * scaleY));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function WeatherCardMesh({
  reducedMotion,
  weather,
}: {
  reducedMotion: boolean;
  weather: WeatherState;
}) {
  const { viewport, size } = useThree();
  const lightRef = useRef<THREE.PointLight>(null);

  const aspect = size.width > 0 && size.height > 0 ? size.height / size.width : 1;
  const texHeight = Math.max(384, Math.min(768, Math.round(512 * aspect)));

  const cardTexture = useMemo(
    () => createWeatherCardTexture(weather, 512, texHeight),
    [weather, texHeight],
  );

  useEffect(() => {
    return () => {
      cardTexture.dispose();
    };
  }, [cardTexture]);

  useFrame(({ clock }) => {
    if (!lightRef.current || reducedMotion) return;
    const t = clock.getElapsedTime() * 0.5;
    lightRef.current.position.x = Math.sin(t) * 1.6;
    lightRef.current.position.y = Math.cos(t * 0.8) * 1.2 + 0.6;
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        color="#FFFFFF"
        intensity={0.45}
        position={[1.2, 1.4, 3.8]}
        decay={0}
      />
      <mesh
        position={[0, 0, 0]}
        scale={[viewport.width * 1.01, viewport.height * 1.01, 1]}
      >
        <planeGeometry args={[1, 1, 1, 1]} />
        <meshStandardMaterial
          map={cardTexture}
          emissiveMap={cardTexture}
          emissive="#FFFFFF"
          emissiveIntensity={0.86}
          roughness={0.45}
          metalness={0.08}
        />
      </mesh>
    </>
  );
}

export function WeatherWidget3D({ reducedMotion, weather }: WeatherWidget3DProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-[20px] bg-[#2B2B2B] p-3.5 text-left text-white">
        <div>
          <div className="text-[13px] font-semibold">{weather.location}</div>
          <div className="text-[36px] font-light leading-none">{weather.temp}°</div>
        </div>
        <div className="text-[12px]">
          <div>{weather.condition}</div>
          <div>
            H:{weather.high}° L:{weather.low}°
          </div>
        </div>
      </div>
    );
  }

  return (
    <Canvas
      className="block h-full w-full"
      style={{ width: '100%', height: '100%', display: 'block' }}
      shadows={false}
      dpr={isSoftwareGl ? 1 : [1, 2]}
      gl={{
        alpha: false,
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
        fov={26}
        near={0.1}
        far={20}
      />
      <ambientLight color="#FFFFFF" intensity={0.6} />
      <directionalLight color="#FFFFFF" intensity={0.75} position={[-3, 4, 5]} />
      <WeatherCardMesh reducedMotion={reducedMotion} weather={weather} />
    </Canvas>
  );
}
