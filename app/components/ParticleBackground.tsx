"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ParticleBackgroundProps = {
  className?: string;
  color?: string;
  particleCount?: number;
};

export default function ParticleBackground({
  className,
  color = "#96f048",
  particleCount = 1250,
}: ParticleBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const range = 180; // world-space spread
    const minZ = -range; // ensure particles stay behind the camera frustum
    const maxZ = 40;    // avoid getting too close to camera
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * range;
      positions[i3 + 1] = (Math.random() - 0.5) * range * 0.6; // slightly flatter
      positions[i3 + 2] = minZ + Math.random() * (maxZ - minZ);
      scales[i] = Math.random() * 1 + 0.5;
    }
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    //particlesGeometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const particlesMaterial = new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size: 0.3, // slightly smaller
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const mouse = new THREE.Vector2(0, 0);
    const targetRotation = new THREE.Vector2(0, 0);

    const onPointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      mouse.set(x * 2 - 1, -(y * 2 - 1));
      targetRotation.x = mouse.y * 0.2;
      targetRotation.y = mouse.x * 0.3;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // subtle idle motion
      particles.rotation.y += 0.0008;
      particles.rotation.x = THREE.MathUtils.lerp(particles.rotation.x, targetRotation.x, 0.05);
      particles.rotation.y = THREE.MathUtils.lerp(particles.rotation.y, targetRotation.y + elapsed * 0.02, 0.05);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      if (rendererRef.current) {
        container.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, [color, particleCount]);

  return (
    <div
      ref={containerRef}
      className={
        [
          "pointer-events-none absolute inset-0",
          className || "",
        ].join(" ")
      }
      aria-hidden
    />
  );
}


