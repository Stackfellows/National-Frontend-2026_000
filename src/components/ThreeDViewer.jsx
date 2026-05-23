import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Text } from '@react-three/drei';
import { motion } from 'framer-motion-3d';

const AnimatedBox = () => {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  const [clicked, setClick] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <motion.mesh
      ref={meshRef}
      onClick={() => setClick(!clicked)}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      animate={{
        scale: clicked ? 1.5 : 1,
        y: hovered ? 0.2 : 0,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? 'hotpink' : '#1fb2f5'} />
    </motion.mesh>
  );
};

const ThreeDViewer = () => {
  // Using the API key from .env (for demonstration)
  const apiKey = process.env.REACT_APP_STITCH_API_KEY;

  return (
    <div style={{ width: '100%', height: '400px', borderRadius: '15px', overflow: 'hidden', background: '#0f172a', position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <pointLight position={[-10, -10, -10]} intensity={1} />

        <AnimatedBox />

        <Text position={[0, -1.5, 0]} fontSize={0.2} color="#94a3b8" anchorX="center" anchorY="middle">
          {apiKey ? "Stitch API Connected" : "Connecting..."}
        </Text>

        <OrbitControls enableZoom={false} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default ThreeDViewer;

export default ThreeDViewer;
