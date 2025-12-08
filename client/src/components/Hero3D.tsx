'use client';
import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

interface Hero3DProps {
  className?: string;
}

export default function Hero3D({ className = '' }: Hero3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const mousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (e) {
      console.warn('WebGL not supported, falling back to gradient');
      setIsLoaded(true);
      return;
    }

    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 30;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const particleCount = 1500;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const neonPink = new THREE.Color(0xff00c8);
    const neonCyan = new THREE.Color(0x00e5ff);
    const neonLime = new THREE.Color(0xa8ff00);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      const radius = 20 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi) - 20;

      const colorChoice = Math.random();
      let color: THREE.Color;
      if (colorChoice < 0.33) {
        color = neonPink;
      } else if (colorChoice < 0.66) {
        color = neonCyan;
      } else {
        color = neonLime;
      }
      
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      sizes[i] = Math.random() * 2 + 0.5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const lineCount = 50;
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(lineCount * 6);
    const lineColors = new Float32Array(lineCount * 6);

    for (let i = 0; i < lineCount; i++) {
      const i6 = i * 6;
      const radius = 15 + Math.random() * 25;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi) - 20;

      const length = 2 + Math.random() * 3;
      const angle = Math.random() * Math.PI * 2;

      linePositions[i6] = x;
      linePositions[i6 + 1] = y;
      linePositions[i6 + 2] = z;
      linePositions[i6 + 3] = x + Math.cos(angle) * length;
      linePositions[i6 + 4] = y + Math.sin(angle) * length;
      linePositions[i6 + 5] = z + (Math.random() - 0.5) * length;

      const color = Math.random() > 0.5 ? neonCyan : neonPink;
      lineColors[i6] = color.r;
      lineColors[i6 + 1] = color.g;
      lineColors[i6 + 2] = color.b;
      lineColors[i6 + 3] = color.r * 0.3;
      lineColors[i6 + 4] = color.g * 0.3;
      lineColors[i6 + 5] = color.b * 0.3;
    }

    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    const torusGeometry = new THREE.TorusGeometry(12, 0.05, 16, 100);
    const torusMaterial = new THREE.MeshBasicMaterial({ 
      color: neonCyan, 
      transparent: true, 
      opacity: 0.3 
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.rotation.x = Math.PI / 2;
    torus.position.z = -10;
    scene.add(torus);

    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(18, 0.03, 16, 100),
      new THREE.MeshBasicMaterial({ color: neonPink, transparent: true, opacity: 0.2 })
    );
    torus2.rotation.x = Math.PI / 3;
    torus2.position.z = -15;
    scene.add(torus2);

    setIsLoaded(true);

    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      };
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        mousePosition.current = {
          x: (event.touches[0].clientX / window.innerWidth) * 2 - 1,
          y: -(event.touches[0].clientY / window.innerHeight) * 2 + 1,
        };
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      particles.rotation.y = elapsed * 0.05;
      particles.rotation.x = Math.sin(elapsed * 0.1) * 0.1;

      const targetRotationX = mousePosition.current.y * 0.2;
      const targetRotationY = mousePosition.current.x * 0.2;
      
      camera.rotation.x += (targetRotationX - camera.rotation.x) * 0.05;
      camera.rotation.y += (targetRotationY - camera.rotation.y) * 0.05;

      torus.rotation.z = elapsed * 0.2;
      torus2.rotation.z = -elapsed * 0.15;
      torus2.rotation.y = elapsed * 0.1;

      lines.rotation.y = elapsed * 0.03;
      lines.rotation.z = Math.sin(elapsed * 0.2) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      renderer.dispose();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`absolute inset-0 ${className}`}
      style={{ 
        opacity: isLoaded ? 1 : 0, 
        transition: 'opacity 1s ease-in-out' 
      }}
      aria-hidden="true"
      data-testid="hero-3d-scene"
    />
  );
}
