import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import FloatingShapes from './FloatingShapes';

const Scene: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]} // optimize for high DPI screens
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} color="#404040" />
        <directionalLight 
          position={[-1, 1, 1]} 
          intensity={1.2} 
          color="#ff1493" 
        />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#ff69b4" />
        
        <FloatingShapes />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Suspense>
    </Canvas>
  );
};

export default Scene;
