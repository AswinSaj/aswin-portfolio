import * as THREE from 'three';

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, WARP)
 * from the GPU renderer string so rendering cost can adapt cleanly.
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Creates a procedural fallback CanvasTexture matching the exact macOS
 * gradient wave color palette while the reference wallpaper image loads.
 */
export function createFallbackWallpaperTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1920;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const base = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    base.addColorStop(0, '#FF5722');
    base.addColorStop(0.28, '#E91E63');
    base.addColorStop(0.55, '#9C27B0');
    base.addColorStop(0.8, '#3F51B5');
    base.addColorStop(1, '#2E7D32');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Lower green wave silhouette matching screenshot composition
    ctx.fillStyle = '#2E7D32';
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.22);
    ctx.bezierCurveTo(
      canvas.width * 0.35,
      canvas.height * 0.36,
      canvas.width * 0.68,
      canvas.height * 0.62,
      canvas.width,
      canvas.height * 0.58,
    );
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Loads the reference screenshot (/assets/aistudio/image_cdc12a5c.png),
 * cleanly removes the baked-in top menu bar, cursor, and bottom dock
 * by extrapolating the adjacent wallpaper wave bands, and returns a sharp
 * sRGB CanvasTexture ready for React Three Fiber.
 */
export function loadCleanWallpaperTexture(
  maxAnisotropy: number,
): Promise<THREE.CanvasTexture> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const targetW = 1920;
      const targetH = 1200; // Exact 16:10 matching 2880x1800 source

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = targetW;
      srcCanvas.height = targetH;
      const sctx = srcCanvas.getContext('2d', { willReadFrequently: true });
      if (!sctx) {
        reject(new Error('Failed to create 2D context for wallpaper texture'));
        return;
      }

      sctx.drawImage(img, 0, 0, targetW, targetH);
      const imageData = sctx.getImageData(0, 0, targetW, targetH);
      const data = imageData.data;

      // 1. Cleanly heal top menu bar (rows 0..38) by extrapolating along the
      //    diagonal wave slope (~1.35px horizontal shift per vertical px)
      const topCleanRow = 40;
      const topSlope = 1.35;
      for (let y = 0; y < topCleanRow; y++) {
        const dy = topCleanRow - y;
        for (let x = 0; x < targetW; x++) {
          const srcX = Math.max(0, Math.min(targetW - 1, Math.round(x - dy * topSlope)));
          // Sample 3-row average around topCleanRow for smooth anti-aliased wave continuity
          const r0 = ((topCleanRow) * targetW + srcX) * 4;
          const r1 = ((topCleanRow + 2) * targetW + srcX) * 4;
          const dst = (y * targetW + x) * 4;
          data[dst] = (data[r0] * 2 + data[r1]) / 3;
          data[dst + 1] = (data[r0 + 1] * 2 + data[r1 + 1]) / 3;
          data[dst + 2] = (data[r0 + 2] * 2 + data[r1 + 2]) / 3;
          data[dst + 3] = 255;
        }
      }

      // 2. Cleanly heal bottom cursor + dock zone (rows 1052..1199)
      //    by smoothly continuing the green wave gradient downward from rows 1038..1051
      const bottomCleanRow = 1050;
      const sampleBand = 6;
      for (let y = bottomCleanRow; y < targetH; y++) {
        const dy = y - bottomCleanRow;
        const fade = Math.min(1, dy / 140);
        for (let x = 0; x < targetW; x++) {
          // Slight diagonal wave drift following the lower green curve
          const shiftedX = Math.max(
            0,
            Math.min(targetW - 1, Math.round(x + dy * 0.25)),
          );
          let rSum = 0;
          let gSum = 0;
          let bSum = 0;
          for (let k = 0; k < sampleBand; k++) {
            const sy = bottomCleanRow - 1 - k * 2;
            const idx = (sy * targetW + shiftedX) * 4;
            rSum += data[idx];
            gSum += data[idx + 1];
            bSum += data[idx + 2];
          }
          const avgR = rSum / sampleBand;
          const avgG = gSum / sampleBand;
          const avgB = bSum / sampleBand;

          // Subtle natural deepening toward bottom edge of the green wave
          const darken = 1 - fade * 0.08;
          const dst = (y * targetW + x) * 4;
          data[dst] = Math.round(avgR * darken);
          data[dst + 1] = Math.round(avgG * darken);
          data[dst + 2] = Math.round(avgB * darken);
          data[dst + 3] = 255;
        }
      }

      sctx.putImageData(imageData, 0, 0);

      const texture = new THREE.CanvasTexture(srcCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.anisotropy = Math.min(16, Math.max(1, maxAnisotropy));
      texture.needsUpdate = true;
      resolve(texture);
    };
    img.onerror = (err) => reject(err);
    img.src = '/assets/aistudio/image_cdc12a5c.png';
  });
}
