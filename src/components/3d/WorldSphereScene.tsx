'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const WorldSphereScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe0e7ff, 3.8);
    keyLight.position.set(4, 5, 3);
    scene.add(keyLight);

    const violetRim = new THREE.PointLight(0x9333ea, 14, 22);
    violetRim.position.set(-5, -3, -2);
    scene.add(violetRim);

    const neonPoint = new THREE.PointLight(0xc084fc, 9, 16);
    neonPoint.position.set(3, -4, 4);
    scene.add(neonPoint);

    // 3. World Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Load GLB Model
    const loader = new GLTFLoader();
    loader.load(
      '/assets/model.glb',
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(1.4, 1.4, 1.4);
        worldGroup.add(model);
      },
      undefined,
      (err) => {
        console.warn('Fallback sphere on error:', err);
        // Fallback procedural crust
        const sphereGeo = new THREE.SphereGeometry(1.8, 32, 32);
        const crustMat = new THREE.MeshStandardMaterial({
          color: 0x08070d,
          roughness: 0.65,
          metalness: 0.7,
        });
        const fallbackMesh = new THREE.Mesh(sphereGeo, crustMat);
        worldGroup.add(fallbackMesh);
      }
    );

    // Glowing Purple Ley-line Grid Shell
    const gridGeo = new THREE.SphereGeometry(1.82, 24, 24);
    const gridMat = new THREE.MeshStandardMaterial({
      color: 0x1e103a,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.7,
      roughness: 0.3,
      metalness: 0.9,
      wireframe: true,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    worldGroup.add(gridMesh);

    // Atmosphere Glow Shell
    const atmoGeo = new THREE.SphereGeometry(1.95, 32, 32);
    const atmoMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      roughness: 1,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    worldGroup.add(atmoMesh);

    // Orbital Ring
    const ringGeo = new THREE.RingGeometry(2.5, 3.2, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x9333ea,
      emissive: 0xc084fc,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.set(Math.PI / 2.8, Math.PI / 6, 0);
    worldGroup.add(ringMesh);

    // Orbiting Dust Particles
    const dustCount = 80;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const radius = 2.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      dustPos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = radius * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0xc084fc,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    worldGroup.add(dustPoints);

    // 4. Mouse Interactive Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.8;
      targetY = y * 0.8;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // 5. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      worldGroup.rotation.y += delta * 0.22;
      worldGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.08 + mouseY * 0.5;
      worldGroup.rotation.z = mouseX * 0.5;

      ringMesh.rotation.z += delta * 0.1;
      dustPoints.rotation.y -= delta * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full min-h-[420px] lg:min-h-[560px] relative cursor-grab" />;
};
