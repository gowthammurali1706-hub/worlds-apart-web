'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Logo3DScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 550;
    const height = container.clientHeight || 550;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    container.appendChild(renderer.domElement);

    // 2. High-Contrast Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    const frontLight = new THREE.DirectionalLight(0xffffff, 4.2);
    frontLight.position.set(0, 2, 7);
    scene.add(frontLight);

    const cyanRim = new THREE.PointLight(0x38bdf8, 22, 25);
    cyanRim.position.set(-4, 3, 4);
    scene.add(cyanRim);

    const blueRim = new THREE.PointLight(0x2563eb, 18, 25);
    blueRim.position.set(4, -3, 3);
    scene.add(blueRim);

    const magmaPoint = new THREE.PointLight(0xf97316, 14, 15);
    magmaPoint.position.set(1.5, 1.5, 1.5);
    scene.add(magmaPoint);

    // 3. Master Logo Emblem Group
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    // ----------------------------------------------------
    // A. Stepped Diamond Portal Frame with Cyan Neon Edge (100% Transparent Interior)
    // ----------------------------------------------------
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0.1, -0.4);

    const outerCyanMat = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.6,
      roughness: 0.2,
      metalness: 0.8,
    });

    const innerNavyMat = new THREE.MeshStandardMaterial({
      color: 0x070d1e,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.8,
      roughness: 0.3,
      metalness: 0.7,
    });

    const beamGeo = new THREE.BoxGeometry(3.1, 0.32, 0.35);

    // Outer Cyan Diamond Beams
    const q1 = new THREE.Mesh(beamGeo, outerCyanMat);
    q1.position.set(1.45, 1.45, 0);
    q1.rotation.set(0, 0, -Math.PI / 4);

    const q2 = new THREE.Mesh(beamGeo, outerCyanMat);
    q2.position.set(-1.45, 1.45, 0);
    q2.rotation.set(0, 0, Math.PI / 4);

    const q3 = new THREE.Mesh(beamGeo, outerCyanMat);
    q3.position.set(-1.45, -1.45, 0);
    q3.rotation.set(0, 0, -Math.PI / 4);

    const q4 = new THREE.Mesh(beamGeo, outerCyanMat);
    q4.position.set(1.45, -1.45, 0);
    q4.rotation.set(0, 0, Math.PI / 4);

    portalGroup.add(q1, q2, q3, q4);

    // Stepped Inner Voxel Border
    const innerBeamGeo = new THREE.BoxGeometry(2.6, 0.22, 0.38);
    const iq1 = new THREE.Mesh(innerBeamGeo, innerNavyMat);
    iq1.position.set(1.2, 1.2, 0.05);
    iq1.rotation.set(0, 0, -Math.PI / 4);

    const iq2 = new THREE.Mesh(innerBeamGeo, innerNavyMat);
    iq2.position.set(-1.2, 1.2, 0.05);
    iq2.rotation.set(0, 0, Math.PI / 4);

    const iq3 = new THREE.Mesh(innerBeamGeo, innerNavyMat);
    iq3.position.set(-1.2, -1.2, 0.05);
    iq3.rotation.set(0, 0, -Math.PI / 4);

    const iq4 = new THREE.Mesh(innerBeamGeo, innerNavyMat);
    iq4.position.set(1.2, -1.2, 0.05);
    iq4.rotation.set(0, 0, Math.PI / 4);

    portalGroup.add(iq1, iq2, iq3, iq4);

    logoGroup.add(portalGroup);

    // ----------------------------------------------------
    // B. Globe 1: Lush Earth Voxel World (Lower-Left Inside Portal)
    // ----------------------------------------------------
    const earthGroup = new THREE.Group();
    const earthRadius = 0.95;
    const earthStep = 0.22;
    const boxGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);

    const oceanMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.25, metalness: 0.2 });
    const shallowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.4,
      roughness: 0.2,
    });
    const landMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.5 });
    const forestMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.5 });
    const iceMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 });

    for (let x = -earthRadius; x <= earthRadius; x += earthStep) {
      for (let y = -earthRadius; y <= earthRadius; y += earthStep) {
        for (let z = -earthRadius; z <= earthRadius; z += earthStep) {
          const dist = Math.sqrt(x * x + y * y + z * z);
          if (dist > earthRadius - 0.22 && dist <= earthRadius) {
            const isOcean = Math.sin(x * 3.5 + y * 2.5 + z * 3) > 0.12;
            const isSnow = y > 0.75 || y < -0.75;
            let mat = oceanMat;
            if (isSnow) mat = iceMat;
            else if (!isOcean) mat = Math.sin(x * 5) > 0 ? landMat : forestMat;
            else if (dist > earthRadius - 0.08) mat = shallowMat;

            const mesh = new THREE.Mesh(boxGeo, mat);
            mesh.position.set(x, y, z);
            earthGroup.add(mesh);
          }
        }
      }
    }

    earthGroup.position.set(-0.85, -0.15, 0.25);
    logoGroup.add(earthGroup);

    // ----------------------------------------------------
    // C. Globe 2: Volcanic Magma Voxel World (Upper-Right Inside Portal)
    // ----------------------------------------------------
    const magmaGroup = new THREE.Group();
    const magmaRadius = 0.88;
    const magmaStep = 0.22;

    const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8, metalness: 0.3 });
    const orangeLavaMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 2.2,
      roughness: 0.3,
    });
    const yellowCoreMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.6,
      roughness: 0.2,
    });

    for (let x = -magmaRadius; x <= magmaRadius; x += magmaStep) {
      for (let y = -magmaRadius; y <= magmaRadius; y += magmaStep) {
        for (let z = -magmaRadius; z <= magmaRadius; z += magmaStep) {
          const dist = Math.sqrt(x * x + y * y + z * z);
          if (dist > magmaRadius - 0.22 && dist <= magmaRadius) {
            const isLava = Math.sin(x * 4 + y * 4 + z * 2.2) > 0.18;
            let mat = obsidianMat;
            if (isLava) {
              const isHot = Math.sin(x * 6 + y * 3) > 0.4;
              mat = isHot ? yellowCoreMat : orangeLavaMat;
            }
            const mesh = new THREE.Mesh(boxGeo, mat);
            mesh.position.set(x, y, z);
            magmaGroup.add(mesh);
          }
        }
      }
    }

    magmaGroup.position.set(0.9, 0.9, -0.15);
    logoGroup.add(magmaGroup);

    // ----------------------------------------------------
    // D. Cyber Circuit Shard Lines (Cyan & Lime Accents)
    // ----------------------------------------------------
    const shardGroup = new THREE.Group();
    const cyanShardMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.2,
    });
    const limeShardMat = new THREE.MeshStandardMaterial({
      color: 0x84cc16,
      emissive: 0xa3e635,
      emissiveIntensity: 2.0,
    });

    const s1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.06), cyanShardMat);
    s1.position.set(-2.4, 1.2, 0);
    s1.rotation.z = Math.PI / 6;

    const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.05), limeShardMat);
    s2.position.set(2.3, 1.4, 0);
    s2.rotation.z = -Math.PI / 4;

    const s3 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.05), cyanShardMat);
    s3.position.set(-2.2, -1.2, 0);
    s3.rotation.z = -Math.PI / 5;

    const s4 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.06), limeShardMat);
    s4.position.set(2.2, -1.1, 0);
    s4.rotation.z = Math.PI / 4;

    shardGroup.add(s1, s2, s3, s4);
    logoGroup.add(shardGroup);

    // ----------------------------------------------------
    // E. Ambient Floating Particles
    // ----------------------------------------------------
    const starCount = 300;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 16;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 4. Mouse Interactive Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.9;
      targetY = y * 0.9;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 5. Continuous 3D Emblem Rotation Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth mouse tilt
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Gentle floating bob
      logoGroup.position.y = Math.sin(elapsed * 1.6) * 0.15;

      // Continuous 3D Rotation of the Logo Emblem
      logoGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.28 + mouseX * 0.6;
      logoGroup.rotation.x = Math.cos(elapsed * 0.6) * 0.08 + mouseY * 0.5;
      logoGroup.rotation.z = Math.sin(elapsed * 0.4) * 0.04;

      // Independent globe inner rotations
      earthGroup.rotation.y += delta * 0.5;
      earthGroup.rotation.x += delta * 0.15;
      magmaGroup.rotation.y -= delta * 0.45;
      magmaGroup.rotation.z += delta * 0.12;

      stars.rotation.y += delta * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 550;
      const h = container.clientHeight || 550;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[460px] sm:min-h-[560px] relative cursor-grab active:cursor-grabbing"
    />
  );
};
