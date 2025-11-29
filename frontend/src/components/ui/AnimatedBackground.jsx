import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const AnimatedBackground = () => {
  const mountRef = useRef(null);
  const frameRef = useRef();

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Create much larger and more visible particles
    const createEnhancedParticleSystem = (count, size, color, spread, shape = 'glow', speed = 2) => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const velocities = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const alphas = new Float32Array(count);
      
      for(let i = 0; i < count * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * spread;
        positions[i + 1] = (Math.random() - 0.5) * spread;
        positions[i + 2] = (Math.random() - 0.5) * spread;
        
        // Much faster velocities
        velocities[i] = (Math.random() - 0.5) * 0.08 * speed;
        velocities[i + 1] = (Math.random() - 0.5) * 0.08 * speed;
        velocities[i + 2] = (Math.random() - 0.5) * 0.08 * speed;
        
        // More vibrant colors
        const colorVariation = Math.random() * 0.5;
        colors[i] = Math.min(1, color.r + colorVariation);
        colors[i + 1] = Math.min(1, color.g + colorVariation);
        colors[i + 2] = Math.min(1, color.b + colorVariation);
        
        // Larger sizes
        sizes[i / 3] = size * (0.8 + Math.random() * 1.2);
        
        // Random alpha for twinkling effect
        alphas[i / 3] = 0.6 + Math.random() * 0.4;
      }
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));

      let material;
      
      if (shape === 'glow') {
        // Create large glowing circular particles
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const context = canvas.getContext('2d');
        const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
        gradient.addColorStop(0, 'rgba(255,255,255,1)');
        gradient.addColorStop(0.1, `rgba(${Math.floor(color.r * 255)}, ${Math.floor(color.g * 255)}, ${Math.floor(color.b * 255)}, 1)`);
        gradient.addColorStop(0.4, `rgba(${Math.floor(color.r * 255)}, ${Math.floor(color.g * 255)}, ${Math.floor(color.b * 255)}, 0.6)`);
        gradient.addColorStop(1, 'rgba(255,255,255,0)');
        
        context.fillStyle = gradient;
        context.fillRect(0, 0, 128, 128);
        
        const texture = new THREE.CanvasTexture(canvas);
        material = new THREE.PointsMaterial({
          size: size,
          sizeAttenuation: true,
          map: texture,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          vertexColors: true,
          depthWrite: false
        });
      } else if (shape === 'sparkle') {
        // Sparkle particles
        const sparkleCanvas = document.createElement('canvas');
        sparkleCanvas.width = 64;
        sparkleCanvas.height = 64;
        const sparkleContext = sparkleCanvas.getContext('2d');
        
        // Draw a star burst
        sparkleContext.fillStyle = `rgba(255, 255, 255, 0.9)`;
        for (let i = 0; i < 8; i++) {
          const angle = (Math.PI * 2 * i) / 8;
          const length = 20;
          sparkleContext.beginPath();
          sparkleContext.moveTo(32, 32);
          sparkleContext.lineTo(32 + Math.cos(angle) * length, 32 + Math.sin(angle) * length);
          sparkleContext.strokeStyle = `rgba(${Math.floor(color.r * 255)}, ${Math.floor(color.g * 255)}, ${Math.floor(color.b * 255)}, 0.8)`;
          sparkleContext.lineWidth = 3;
          sparkleContext.stroke();
        }
        
        const sparkleTexture = new THREE.CanvasTexture(sparkleCanvas);
        material = new THREE.PointsMaterial({
          size: size * 1.5,
          map: sparkleTexture,
          transparent: true,
          opacity: 0.8,
          blending: THREE.AdditiveBlending,
          vertexColors: true,
          depthWrite: false
        });
      } else if (shape === 'ring') {
        // Ring particles
        const ringCanvas = document.createElement('canvas');
        ringCanvas.width = 96;
        ringCanvas.height = 96;
        const ringContext = ringCanvas.getContext('2d');
        
        ringContext.strokeStyle = `rgba(${Math.floor(color.r * 255)}, ${Math.floor(color.g * 255)}, ${Math.floor(color.b * 255)}, 0.8)`;
        ringContext.lineWidth = 4;
        ringContext.beginPath();
        ringContext.arc(48, 48, 20, 0, Math.PI * 2);
        ringContext.stroke();
        
        const ringTexture = new THREE.CanvasTexture(ringCanvas);
        material = new THREE.PointsMaterial({
          size: size * 1.2,
          map: ringTexture,
          transparent: true,
          opacity: 0.7,
          blending: THREE.AdditiveBlending,
          vertexColors: true,
          depthWrite: false
        });
      }
      
      const particles = new THREE.Points(geometry, material);
      particles.userData = {
        velocities: velocities,
        originalPositions: [...positions],
        speed: speed,
        alphas: alphas,
        timeOffsets: new Float32Array(count).map(() => Math.random() * Math.PI * 2)
      };
      
      return particles;
    };

    // Create multiple highly visible particle systems
    const mainParticles = createEnhancedParticleSystem(800, 0.15, new THREE.Color(0.133, 0.773, 0.369), 25, 'glow', 3);
    scene.add(mainParticles);

    const sparkleParticles = createEnhancedParticleSystem(400, 0.12, new THREE.Color(0.522, 0.937, 0.675), 20, 'sparkle', 2.5);
    scene.add(sparkleParticles);

    const ringParticles = createEnhancedParticleSystem(300, 0.1, new THREE.Color(1, 1, 1), 18, 'ring', 2);
    scene.add(ringParticles);

    const fastBackgroundParticles = createEnhancedParticleSystem(600, 0.08, new THREE.Color(0.067, 0.387, 0.185), 30, 'glow', 4);
    scene.add(fastBackgroundParticles);

    camera.position.z = 15;

    // Enhanced mouse interaction with stronger effect
    const mouse = new THREE.Vector2(0, 0);
    const targetMouse = new THREE.Vector2(0, 0);
    let mouseMoved = false;
    
    const handleMouseMove = (event) => {
      mouseMoved = true;
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleMouseLeave = () => {
      mouseMoved = false;
      targetMouse.set(0, 0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const clock = new THREE.Clock();

    const animateParticles = (particles, elapsedTime) => {
      const positions = particles.geometry.attributes.position.array;
      const velocities = particles.userData.velocities;
      const timeOffsets = particles.userData.timeOffsets;
      const speed = particles.userData.speed;
      
      for(let i = 0; i < positions.length; i += 3) {
        const particleIndex = i / 3;
        const timeOffset = timeOffsets[particleIndex];
        
        // Update position with velocity
        positions[i] += velocities[i] * speed;
        positions[i + 1] += velocities[i + 1] * speed;
        positions[i + 2] += velocities[i + 2] * speed;
        
        // Boundary check with wrap-around
        const spread = 25;
        if (Math.abs(positions[i]) > spread) positions[i] = -Math.sign(positions[i]) * spread;
        if (Math.abs(positions[i + 1]) > spread) positions[i + 1] = -Math.sign(positions[i + 1]) * spread;
        if (Math.abs(positions[i + 2]) > spread) positions[i + 2] = -Math.sign(positions[i + 2]) * spread;
        
        // Strong mouse influence
        if (mouseMoved) {
          const distanceToMouse = Math.sqrt(
            Math.pow(positions[i] - mouse.x * 20, 2) +
            Math.pow(positions[i + 1] - mouse.y * 20, 2)
          );
          
          if (distanceToMouse < 8) {
            const force = 0.1;
            positions[i] += (positions[i] - mouse.x * 20) * force;
            positions[i + 1] += (positions[i + 1] - mouse.y * 20) * force;
          }
        }
        
        // Pulsing and wave effects
        positions[i] += Math.sin(elapsedTime * 2 + timeOffset) * 0.02;
        positions[i + 1] += Math.cos(elapsedTime * 1.5 + timeOffset) * 0.02;
        positions[i + 2] += Math.sin(elapsedTime * 1.2 + timeOffset) * 0.01;
      }
      
      particles.geometry.attributes.position.needsUpdate = true;
      
      // Dynamic rotation
      particles.rotation.x = elapsedTime * 0.2;
      particles.rotation.y = elapsedTime * 0.3;
      particles.rotation.z = Math.sin(elapsedTime * 0.1) * 0.1;
    };

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse movement
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      // Animate each particle system with different characteristics
      animateParticles(mainParticles, elapsedTime);
      animateParticles(sparkleParticles, elapsedTime + 1);
      animateParticles(ringParticles, elapsedTime + 2);
      animateParticles(fastBackgroundParticles, elapsedTime + 0.5);

      // Dynamic camera movement
      camera.position.x = Math.sin(elapsedTime * 0.1) * 2 + mouse.x * 3;
      camera.position.y = Math.cos(elapsedTime * 0.08) * 2 + mouse.y * 3;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      // Clean up
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <>
      <div 
        ref={mountRef} 
        className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
        style={{ 
          background: 'radial-gradient(ellipse at center, rgba(26,26,26,0.8) 0%, rgba(10,10,10,0.9) 100%)'
        }}
      />
      
      {/* Enhanced 2D overlay effects */}
      <div className="fixed top-0 left-0 w-full h-full -z-5 pointer-events-none overflow-hidden">
        {/* Large animated gradient orbs */}
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-r from-primary-500/30 to-green-300/30 rounded-full blur-3xl animate-pulse-fast" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-l from-primary-600/25 to-green-400/25 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-primary-400/20 to-transparent rounded-full blur-2xl animate-float" />
        
        {/* Large floating particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-40 animate-particle-float"
            style={{
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
              background: `radial-gradient(circle, rgba(34, 197, 94, ${0.4 + Math.random() * 0.4}) 0%, rgba(34, 197, 94, 0) 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${4 + Math.random() * 8}s`
            }}
          />
        ))}
        
        {/* Sparkle effects */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute animate-sparkle"
            style={{
              width: '6px',
              height: '6px',
              background: 'white',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              boxShadow: '0 0 10px 2px rgba(34, 197, 94, 0.8)'
            }}
          />
        ))}
      </div>
    </>
  );
};

export default AnimatedBackground;