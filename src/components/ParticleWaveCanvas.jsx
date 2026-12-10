import React, { useEffect, useRef } from 'react';

/**
 * Renders the flowing 3D emerald dot-matrix ribbon wave seen in the reference video.
 * Uses a perspective-projected particle mesh with ridge-based luminance and
 * automatically freezes on a static frame when prefers-reduced-motion is enabled.
 */
export function ParticleWaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 132;
    let rows = 68;

    const updateSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Scale grid density gracefully for smaller screens while keeping silk texture
      if (width < 640) {
        cols = 88;
        rows = 52;
      } else if (width < 1024) {
        cols = 112;
        rows = 60;
      } else {
        cols = 138;
        rows = 72;
      }
    };

    updateSize();

    const drawFrame = (timeSec) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deep obsidian base
      ctx.fillStyle = '#060807';
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric emerald bloom behind the right-side wave crests
      const glow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.48,
        width * 0.04,
        width * 0.68,
        height * 0.52,
        Math.max(width, height) * 0.62
      );
      glow.addColorStop(0, 'rgba(34, 185, 104, 0.14)');
      glow.addColorStop(0.45, 'rgba(13, 74, 46, 0.08)');
      glow.addColorStop(1, 'rgba(6, 8, 7, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const t = timeSec * 0.42;

      // Perspective parameters tuned so the wave sweeps diagonally bottom-left -> upper-right
      const fov = Math.min(width, height) * 1.15;
      const centerX = width * 0.58;
      const centerY = height * 0.56;

      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1); // 0..1 front-to-back

        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1); // 0..1 left-to-right

          // Base surface coordinates in normalized world space
          const wx = (u - 0.5) * 2.55;
          const wz = (v - 0.5) * 2.15;

          // Multi-layered flowing silk wave displacement
          const diag = wx * 0.75 - wz * 0.65;
          const wave1 = Math.sin(diag * 3.1 - t * 1.15) * 0.34;
          const wave2 = Math.cos(wx * 2.4 + wz * 2.1 + t * 0.85) * 0.22;
          const ridge = Math.sin(diag * 5.2 + wave2 * 2.3 - t * 0.6) * 0.16;
          const fold = Math.sin((u * 1.4 + v * 0.9) * Math.PI + t * 0.45) * 0.18;

          const wy = wave1 + wave2 + ridge + fold;

          // Tilt & rotate mesh gently in 3D space so crests rise on the right
          const rotY = -0.34;
          const rotX = 0.54;

          const x1 = wx * Math.cos(rotY) - wz * Math.sin(rotY);
          const z1 = wx * Math.sin(rotY) + wz * Math.cos(rotY);

          const y2 = wy * Math.cos(rotX) - z1 * Math.sin(rotX);
          const z2 = wy * Math.sin(rotX) + z1 * Math.cos(rotX);

          const depth = z2 + 2.45;
          if (depth <= 0.25) continue;

          const scale = fov / depth;
          const sx = centerX + x1 * scale * 0.68;
          const sy = centerY - y2 * scale * 0.62 + (v - 0.5) * height * 0.16;

          if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

          // Compute crest/specular brightness from wave elevation + slope
          const elevation = (wy + 0.58) / 1.25;
          const crestFactor = Math.max(0, Math.min(1, elevation));
          const highlight = Math.pow(crestFactor, 2.35);

          // Softly dim dots in the upper-left typography zone for clean readability
          const leftFade = Math.min(
            1,
            Math.max(0.14, (sx / width) * 1.15 + (sy / height) * 0.35 - 0.12)
          );

          // Edge vignette fade
          const edgeX = 1 - Math.pow(Math.abs(u - 0.5) * 2, 4);
          const edgeY = 1 - Math.pow(Math.abs(v - 0.5) * 2, 3.2);
          const edgeFade = Math.max(0, edgeX * edgeY);

          const alpha = Math.min(0.95, (0.08 + highlight * 0.88) * leftFade * edgeFade);
          if (alpha < 0.025) continue;

          // Color interpolation: deep forest emerald -> vibrant emerald -> luminous pale mint
          let red;
          let green;
          let blue;

          if (highlight > 0.62) {
            const p = (highlight - 0.62) / 0.38;
            red = Math.round(74 + p * 146);
            green = Math.round(218 + p * 35);
            blue = Math.round(145 + p * 85);
          } else {
            const p = highlight / 0.62;
            red = Math.round(11 + p * 63);
            green = Math.round(68 + p * 150);
            blue = Math.round(42 + p * 103);
          }

          const radius = Math.max(0.65, (0.72 + highlight * 1.15) * (1.75 / depth));

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Protective radial dark scrim behind top-left headline block
      const textScrim = ctx.createRadialGradient(
        width * 0.24,
        height * 0.45,
        width * 0.05,
        width * 0.28,
        height * 0.48,
        width * 0.58
      );
      textScrim.addColorStop(0, 'rgba(6, 8, 7, 0.78)');
      textScrim.addColorStop(0.55, 'rgba(6, 8, 7, 0.36)');
      textScrim.addColorStop(1, 'rgba(6, 8, 7, 0)');
      ctx.fillStyle = textScrim;
      ctx.fillRect(0, 0, width, height);
    };

    let startTime = performance.now();

    const renderLoop = (now) => {
      if (!document.hidden) {
        const elapsed = (now - startTime) / 1000;
        drawFrame(elapsed);
      }
      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderLoop);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(2.4);
    } else {
      animationFrameId = window.requestAnimationFrame(renderLoop);
    }

    const handleResize = () => {
      updateSize();
      if (prefersReducedMotion) {
        drawFrame(2.4);
      }
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (prefersReducedMotion) {
        drawFrame(2.4);
      } else {
        startTime = performance.now();
        animationFrameId = window.requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full anim-initial delay-wave"
    />
  );
}
