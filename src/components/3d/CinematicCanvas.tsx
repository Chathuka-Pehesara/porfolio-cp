'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import * as THREE from 'three';

export const CinematicCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  // Three.js Ambient Particle Stardust in Deep Space
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 20;

    // Ambient Stardust Particles (Lightweight & smooth)
    const starCount = 220;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 60;

      const rand = Math.random();
      if (rand > 0.6) {
        // Muted teal #66B7B0
        starColors[i * 3] = 0.4;
        starColors[i * 3 + 1] = 0.72;
        starColors[i * 3 + 2] = 0.69;
      } else if (rand > 0.3) {
        // Soft champagne #C6A878
        starColors[i * 3] = 0.78;
        starColors[i * 3 + 1] = 0.66;
        starColors[i * 3 + 2] = 0.47;
      } else {
        // Warm ivory #EAE7DF
        starColors[i * 3] = 0.92;
        starColors[i * 3 + 1] = 0.91;
        starColors[i * 3 + 2] = 0.87;
      }
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const ambientLight = new THREE.AmbientLight(0x131b26, 1.0);
    scene.add(ambientLight);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      starField.rotation.y = elapsedTime * 0.005;
      starField.rotation.x = Math.sin(elapsedTime * 0.003) * 0.03;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{
        background: 'radial-gradient(ellipse at 50% 25%, #131B26 0%, #0B1018 65%, #05080c 100%)',
      }}
    >
      {/* 1. Ambient Stardust Canvas */}
      <div ref={mountRef} className="absolute inset-0 z-0" />

      {/* 2. Soft Ambient Atmospheric Aura in Upper Atmosphere */}
      <div
        className="absolute top-[22%] right-[15%] w-[500px] h-[500px] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(102, 183, 176, 0.22) 0%, rgba(198, 168, 120, 0.06) 50%, transparent 75%)',
        }}
      />

      {/* 3. The Celestial Moon Traversing Smoothly Left to Right Across the Horizon */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <motion.div
          className="absolute top-[20%] sm:top-[22%] md:top-[24%]"
          initial={{ x: '-25vw' }}
          animate={{ x: '115vw' }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="relative w-64 sm:w-80 md:w-92 aspect-[512/306] flex items-center justify-center opacity-85">
            {/* Subtle atmospheric teal rim aura around moon */}
            <div className="absolute inset-0 rounded-full bg-radial-glow from-teal-accent/20 via-transparent to-transparent blur-2xl scale-110" />

            {/* Rotating Moon GIF (Optimized lightweight asset) */}
            <Image
              src="/assets/Gifs/placidplace-moon-optimized.gif"
              alt="Revolving Moon"
              fill
              priority
              unoptimized
              className="object-contain filter drop-shadow-[0_0_35px_rgba(102,183,176,0.18)]"
            />
          </div>
        </motion.div>
      </div>

      {/* 4. Edge Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-midnight-950/20 to-midnight-950 pointer-events-none z-20" />
    </div>
  );
};
