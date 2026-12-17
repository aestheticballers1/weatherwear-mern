
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function WeatherBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let animationId;
    let particles;
    let geometry;

    try {
      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(
        60,
        1,
        0.1,
        100
      );

      camera.position.z = 5;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
      );

      renderer.setSize(
        container.clientWidth,
        container.clientHeight
      );

      renderer.setClearColor(0x000000, 0);

      container.appendChild(renderer.domElement);

      const particleCount = 140;
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      }

      geometry = new THREE.BufferGeometry();

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const material = new THREE.PointsMaterial({
        color: 0x60a5fa,
        size: 0.035,
        transparent: true,
        opacity: 0.5,
        sizeAttenuation: true,
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      const render = () => {
        renderer.render(scene, camera);
      };

      const animate = () => {
        if (!container.isConnected) return;

        particles.rotation.y += 0.00035;
        particles.rotation.x += 0.00015;

        render();

        animationId = requestAnimationFrame(animate);
      };

      const resizeObserver = new ResizeObserver(() => {
        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        render();
      });

      resizeObserver.observe(container);

      if (prefersReducedMotion.matches) {
        render();
      } else {
        animate();
      }

      return () => {
        cancelAnimationFrame(animationId);
        resizeObserver.disconnect();

        geometry.dispose();
        material.dispose();

        renderer.dispose();

        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (error) {
      console.warn(
        "Three.js background could not initialize:",
        error
      );

      renderer?.dispose();
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
