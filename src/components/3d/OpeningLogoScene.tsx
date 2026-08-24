'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface OpeningLogoSceneProps {
  scrollProgress: number; // 0 to 1
}

export const OpeningLogoScene: React.FC<OpeningLogoSceneProps> = ({ scrollProgress }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(scrollProgress);
  progressRef.current = scrollProgress;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    container.appendChild(renderer.domElement);

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const cyanKey = new THREE.PointLight(0x38bdf8, 20, 30);
    cyanKey.position.set(-5, 4, 6);
    scene.add(cyanKey);

    const blueKey = new THREE.PointLight(0x2563eb, 16, 30);
    blueKey.position.set(5, -4, 4);
    scene.add(blueKey);

    const orangeKey = new THREE.PointLight(0xf97316, 14, 25);
    orangeKey.position.set(5, 5, 4);
    scene.add(orangeKey);

    const centerLight = new THREE.PointLight(0x38bdf8, 10, 20);
    centerLight.position.set(0, 0, 1.5);
    scene.add(centerLight);

    // Master Root Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ----------------------------------------------------
    // 3. Globe 1: Lush Earth Voxel World (Lower-Left)
    // ----------------------------------------------------
    const earthGroup = new THREE.Group();
    const earthRadius = 1.15;
    const earthStep = 0.26;
    const boxGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);

    const oceanMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2, metalness: 0.3 });
    const shallowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.4,
      roughness: 0.2,
    });
    const landMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.6 });
    const forestMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 });

    for (let x = -earthRadius; x <= earthRadius; x += earthStep) {
      for (let y = -earthRadius; y <= earthRadius; y += earthStep) {
        for (let z = -earthRadius; z <= earthRadius; z += earthStep) {
          const dist = Math.sqrt(x * x + y * y + z * z);
          if (dist > earthRadius - 0.26 && dist <= earthRadius) {
            const isOcean = Math.sin(x * 3.5 + y * 2.5 + z * 3) > 0.12;
            const isSnow = y > 0.85 || y < -0.85;
            let mat = oceanMat;
            if (isSnow) mat = snowMat;
            else if (!isOcean) mat = Math.sin(x * 5) > 0 ? landMat : forestMat;
            else if (dist > earthRadius - 0.08) mat = shallowMat;

            const mesh = new THREE.Mesh(boxGeo, mat);
            mesh.position.set(x, y, z);
            earthGroup.add(mesh);
          }
        }
      }
    }

    const earthHalo = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        wireframe: true,
      })
    );
    earthGroup.add(earthHalo);
    earthGroup.position.set(-1.15, -0.35, 0.45);
    rootGroup.add(earthGroup);

    // ----------------------------------------------------
    // 4. Globe 2: Volcanic Magma Voxel World (Upper-Right)
    // ----------------------------------------------------
    const magmaGroup = new THREE.Group();
    const magmaRadius = 1.1;
    const magmaStep = 0.26;

    const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x121118, roughness: 0.85, metalness: 0.3 });
    const orangeLavaMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 2.2,
      roughness: 0.3,
    });
    const yellowCoreMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.8,
      roughness: 0.2,
    });

    for (let x = -magmaRadius; x <= magmaRadius; x += magmaStep) {
      for (let y = -magmaRadius; y <= magmaRadius; y += magmaStep) {
        for (let z = -magmaRadius; z <= magmaRadius; z += magmaStep) {
          const dist = Math.sqrt(x * x + y * y + z * z);
          if (dist > magmaRadius - 0.26 && dist <= magmaRadius) {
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

    const magmaHalo = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0xea580c,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        wireframe: true,
      })
    );
    magmaGroup.add(magmaHalo);
    magmaGroup.position.set(1.15, 0.95, -0.2);
    rootGroup.add(magmaGroup);

    // ----------------------------------------------------
    // 5. Stepped Diamond Portal Frame (100% Transparent Interior)
    // ----------------------------------------------------
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0.2, -0.6);

    const portalMat = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.4,
      roughness: 0.15,
      metalness: 0.85,
    });
    const beamGeo = new THREE.BoxGeometry(2.9, 0.38, 0.38);

    const q1 = new THREE.Mesh(beamGeo, portalMat);
    q1.position.set(1.45, 1.45, 0);
    q1.rotation.set(0, 0, -Math.PI / 4);

    const q2 = new THREE.Mesh(beamGeo, portalMat);
    q2.position.set(-1.45, 1.45, 0);
    q2.rotation.set(0, 0, Math.PI / 4);

    const q3 = new THREE.Mesh(beamGeo, portalMat);
    q3.position.set(-1.45, -1.45, 0);
    q3.rotation.set(0, 0, -Math.PI / 4);

    const q4 = new THREE.Mesh(beamGeo, portalMat);
    q4.position.set(1.45, -1.45, 0);
    q4.rotation.set(0, 0, Math.PI / 4);

    portalGroup.add(q1, q2, q3, q4);
    rootGroup.add(portalGroup);

    // ----------------------------------------------------
    // 6. MINECRAFT TNT BLOCKS
    // ----------------------------------------------------
    const createTntTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d')!;

      // Red Top & Bottom
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 0, 128, 128);

      // White Center Band
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 36, 128, 56);

      // Black "TNT" Text
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 36px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TNT', 64, 64);

      // Border lines
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(0, 34, 128, 3);
      ctx.fillRect(0, 91, 128, 3);

      const texture = new THREE.CanvasTexture(canvas);
      texture.magFilter = THREE.NearestFilter;
      return texture;
    };

    const tntTex = createTntTexture();
    const tntSideMat = new THREE.MeshStandardMaterial({ map: tntTex, roughness: 0.4 });
    const tntTopMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 });
    const tntMaterials = [
      tntSideMat, tntSideMat, tntTopMat, tntTopMat, tntSideMat, tntSideMat
    ];

    const tntCount = 35;
    const tntGroup = new THREE.Group();
    const tntObjects: Array<{ mesh: THREE.Mesh; dir: THREE.Vector3; speed: number; rotSpeed: THREE.Vector3 }> = [];

    const tntGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
    for (let i = 0; i < tntCount; i++) {
      const mesh = new THREE.Mesh(tntGeo, tntMaterials);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      );
      const speed = 4.0 + Math.random() * 8.0;
      const rotSpeed = new THREE.Vector3(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6
      );
      tntGroup.add(mesh);
      tntObjects.push({ mesh, dir, speed, rotSpeed });
    }
    rootGroup.add(tntGroup);

    // ----------------------------------------------------
    // 7. MINECRAFT END CRYSTALS
    // ----------------------------------------------------
    const createEndCrystal = () => {
      const crystal = new THREE.Group();

      // Obsidian Base
      const baseGeo = new THREE.BoxGeometry(0.38, 0.08, 0.38);
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8, metalness: 0.3 });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = -0.22;
      crystal.add(base);

      // Outer Rotating Glass Crystal Cube
      const glassGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0xd946ef,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        metalness: 0.8,
        side: THREE.DoubleSide,
      });
      const glass = new THREE.Mesh(glassGeo, glassMat);
      glass.name = 'glass';
      crystal.add(glass);

      // Inner Luminous Core Cube
      const coreGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0xd946ef,
        emissiveIntensity: 3.5,
        roughness: 0.2,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.name = 'core';
      crystal.add(core);

      return crystal;
    };

    const crystalCount = 30;
    const crystalGroup = new THREE.Group();
    const crystalObjects: Array<{ group: THREE.Group; dir: THREE.Vector3; speed: number; rotSpeed: THREE.Vector3 }> = [];

    for (let i = 0; i < crystalCount; i++) {
      const crystal = createEndCrystal();
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      );
      const speed = 3.5 + Math.random() * 8.5;
      const rotSpeed = new THREE.Vector3(
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 5
      );
      crystalGroup.add(crystal);
      crystalObjects.push({ group: crystal, dir, speed, rotSpeed });
    }
    rootGroup.add(crystalGroup);

    // ----------------------------------------------------
    // 8. Ambient Glowing Starfield
    // ----------------------------------------------------
    const starCount = 500;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 24;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.055,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ----------------------------------------------------
    // 9. Animation & Scroll Fly-Through Loop
    // ----------------------------------------------------
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const p = progressRef.current; // Scroll progress 0 to 1

      // Gentle floating animation
      rootGroup.position.y = Math.sin(elapsed * 1.5) * 0.1;

      // Base globe rotations
      earthGroup.rotation.y += delta * 0.4;
      earthGroup.rotation.x += delta * 0.14;
      magmaGroup.rotation.y -= delta * 0.35;
      magmaGroup.rotation.z += delta * 0.12;
      stars.rotation.y += delta * 0.03;

      // Scroll-Driven Physical World Separation
      const targetEarthX = -1.15 - p * 9.5;
      const targetEarthY = -0.35 - p * 6.0;
      const targetEarthZ = 0.45 - p * 7.0;
      earthGroup.position.set(targetEarthX, targetEarthY, targetEarthZ);
      const earthScale = Math.max(0.01, 1 - p * 0.85);
      earthGroup.scale.set(earthScale, earthScale, earthScale);

      const targetMagmaX = 1.15 + p * 9.5;
      const targetMagmaY = 0.95 + p * 6.5;
      const targetMagmaZ = -0.2 - p * 7.0;
      magmaGroup.position.set(targetMagmaX, targetMagmaY, targetMagmaZ);
      const magmaScale = Math.max(0.01, 1 - p * 0.85);
      magmaGroup.scale.set(magmaScale, magmaScale, magmaScale);

      // Portal Quad Fracture & Opening
      const disp = p * 7.5;
      q1.position.set(1.45 + disp * 0.85, 1.45 + disp * 0.85, -disp * 1.2);
      q2.position.set(-1.45 - disp * 0.85, 1.45 + disp * 0.85, -disp * 1.2);
      q3.position.set(-1.45 - disp * 0.85, -1.45 - disp * 0.85, -disp * 1.2);
      q4.position.set(1.45 + disp * 0.85, -1.45 - disp * 0.85, -disp * 1.2);

      // Minecraft TNT Explosion Movement
      tntObjects.forEach((t) => {
        const distance = p * t.speed;
        t.mesh.position.copy(t.dir).multiplyScalar(distance);
        t.mesh.position.z += p * 5.0;
        t.mesh.rotation.x += delta * t.rotSpeed.x + p * 0.05;
        t.mesh.rotation.y += delta * t.rotSpeed.y + p * 0.05;
        t.mesh.rotation.z += delta * t.rotSpeed.z;
        const currentScale = Math.max(0, 1 - p * 0.2);
        t.mesh.scale.set(currentScale, currentScale, currentScale);
      });

      // Minecraft End Crystal Explosion Movement & Inner Spin
      crystalObjects.forEach((c) => {
        const distance = p * c.speed;
        c.group.position.copy(c.dir).multiplyScalar(distance);
        c.group.position.z += p * 5.5;
        c.group.rotation.x += delta * c.rotSpeed.x;
        c.group.rotation.y += delta * c.rotSpeed.y;

        const glass = c.group.getObjectByName('glass');
        const core = c.group.getObjectByName('core');
        if (glass) glass.rotation.y += delta * 2.0;
        if (core) {
          core.rotation.y -= delta * 3.0;
          core.rotation.x += delta * 2.0;
        }

        const currentScale = Math.max(0, 1 - p * 0.2);
        c.group.scale.set(currentScale, currentScale, currentScale);
      });

      // Camera Flies Directly INSIDE the Logo Portal Center
      camera.position.z = 8.5 - p * 9.8;
      camera.position.y = 0.2 - p * 0.4;
      camera.lookAt(0, 0, -2);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full relative" />;
};
