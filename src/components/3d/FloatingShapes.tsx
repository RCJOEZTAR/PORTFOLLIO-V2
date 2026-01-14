import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShapes: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-2, 1, -2]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ff1493" wireframe />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[2, -1, -1]}>
          <octahedronGeometry args={[0.8]} />
          <meshStandardMaterial color="#ff69b4" wireframe />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.5} floatIntensity={2}>
        <mesh position={[0, 2, -3]}>
          <torusGeometry args={[0.6, 0.2, 16, 100]} />
          <meshStandardMaterial color="#00ff00" wireframe />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[-3, -2, -2]}>
          <icosahedronGeometry args={[0.7]} />
          <meshStandardMaterial color="#ffbf00" wireframe />
        </mesh>
      </Float>
    </group>
  );
};

export default FloatingShapes;
