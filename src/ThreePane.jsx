import { Canvas, useFrame } from '@react-three/fiber';
import { useStore } from './store';
import { useRef } from 'react';

function Cube({ id, position, color }) {
  const meshRef = useRef();
  const { edges, nodes, updateNodeData } = useStore();

  const isConnected = (sourceId) => edges.some((edge) => edge.source === sourceId && edge.target === id);

  const getSourceNode = (sourceId) => nodes.find((node) => node.id === sourceId);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const currentPosition = [...position];
    let rotationApplied = false;

    if (isConnected('rot1')) {
      const rotNode = getSourceNode('rot1');
      if (rotNode) {
        meshRef.current.rotation.x = t * rotNode.data.speed * 10;
        meshRef.current.rotation.y = t * rotNode.data.speed * 10;
        rotationApplied = true;
      }
    }

    if (isConnected('move1')) {
      const moveNode = getSourceNode('move1');
      if (moveNode) {
        currentPosition[1] = Math.sin(t * moveNode.data.speed * 10) * moveNode.data.amplitude;
      }
    }

    if (meshRef.current) {
      meshRef.current.position.set(...currentPosition);
      updateNodeData(id, { position: currentPosition });
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Scene() {
  const nodes = useStore((state) => state.nodes);
  return (
    <>
      {nodes
        .filter((node) => node.type === 'cube')
        .map((node) => (
          <Cube
            key={node.id}
            id={node.id}
            position={node.data.position}
            color={node.data.color}
          />
        ))}
    </>
  );
}

export function ThreePane() {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Scene />
    </Canvas>
  );
}