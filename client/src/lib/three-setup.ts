declare global {
  interface Window {
    THREE: any;
  }
}

export interface ThreeSetup {
  scene: any;
  camera: any;
  renderer: any;
  particles: any;
  lines: any;
  animate: () => void;
  cleanup: () => void;
}

export function initThreeBackground(canvas: HTMLCanvasElement): ThreeSetup {
  const THREE = window.THREE;
  
  if (!THREE) {
    throw new Error("Three.js not loaded");
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ 
    canvas,
    alpha: true,
    antialias: true
  });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  // Create particles
  const particlesCount = 100;
  const positions = new Float32Array(particlesCount * 3);
  const colors = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20;
    positions[i + 1] = (Math.random() - 0.5) * 20;
    positions[i + 2] = (Math.random() - 0.5) * 20;
    
    colors[i] = 0.2 + Math.random() * 0.3;     // R
    colors[i + 1] = 0.4 + Math.random() * 0.4; // G  
    colors[i + 2] = 0.8 + Math.random() * 0.2; // B
  }

  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.6
  });

  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  // Create connecting lines
  const linesGeometry = new THREE.BufferGeometry();
  const linesMaterial = new THREE.LineBasicMaterial({
    color: 0x3b82f6,
    transparent: true,
    opacity: 0.1
  });

  const lines = new THREE.LineSegments(linesGeometry, linesMaterial);
  scene.add(lines);

  camera.position.z = 10;

  let mouseX = 0;
  let mouseY = 0;
  let animationId: number;

  const handleMouseMove = (event: MouseEvent) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  };

  const handleResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };

  document.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('resize', handleResize);

  function animate() {
    animationId = requestAnimationFrame(animate);

    // Rotate particles
    particles.rotation.x += 0.001;
    particles.rotation.y += 0.002;

    // Mouse interaction
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    // Update lines
    const particlePositions = particles.geometry.attributes.position.array;
    const linePositions = [];

    for (let i = 0; i < particlesCount; i++) {
      for (let j = i + 1; j < particlesCount; j++) {
        const dx = particlePositions[i * 3] - particlePositions[j * 3];
        const dy = particlePositions[i * 3 + 1] - particlePositions[j * 3 + 1];
        const dz = particlePositions[i * 3 + 2] - particlePositions[j * 3 + 2];
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (distance < 3) {
          linePositions.push(
            particlePositions[i * 3], particlePositions[i * 3 + 1], particlePositions[i * 3 + 2],
            particlePositions[j * 3], particlePositions[j * 3 + 1], particlePositions[j * 3 + 2]
          );
        }
      }
    }

    linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    renderer.render(scene, camera);
  }

  function cleanup() {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
    document.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('resize', handleResize);
    
    // Clean up Three.js resources
    scene.remove(particles);
    scene.remove(lines);
    particlesGeometry.dispose();
    particlesMaterial.dispose();
    linesGeometry.dispose();
    linesMaterial.dispose();
    renderer.dispose();
  }

  return {
    scene,
    camera,
    renderer,
    particles,
    lines,
    animate,
    cleanup
  };
}
