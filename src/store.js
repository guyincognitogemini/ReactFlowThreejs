import { create } from 'zustand';
import { addEdge, applyEdgeChanges, applyNodeChanges } from 'reactflow';

const nodeColors = {
  rotate: '#81c784',
  move: '#64b5f6',
  cube: '#ffb74d',
};

export const useStore = create((set, get) => ({
  nodes: [
    {
      id: 'cube1',
      type: 'cube',
      data: { label: 'Cube', position: [0, 0, 0], color: 'orange' },
      position: { x: 250, y: 50 },
    },
    {
      id: 'rot1',
      type: 'rotate',
      data: { label: 'Rotate', speed: 0.01 },
      position: { x: 50, y: 0 },
    },
    {
      id: 'move1',
      type: 'move',
      data: { label: 'Move', speed: 0.02, amplitude: 2 },
      position: { x: 50, y: 200 },
    },
  ],
  edges: [
    { id: 'e-rot1-cube1', source: 'rot1', target: 'cube1', animated: true, style: { stroke: nodeColors.rotate } },
    { id: 'e-move1-cube1', source: 'move1', target: 'cube1', animated: true, style: { stroke: nodeColors.move } },
  ],
  selectedNodeId: null,
  selectedEdgeId: null,
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection) => {
    const sourceNode = get().nodes.find((node) => node.id === connection.source);
    const newEdge = {
      ...connection,
      animated: true,
      style: { stroke: nodeColors[sourceNode.type] },
    };
    set({
      edges: addEdge(newEdge, get().edges),
    });
  },
  onNodeClick: (_, node) => {
    set({ selectedNodeId: node.id, selectedEdgeId: null });
  },
  onEdgeClick: (_, edge) => {
    set({ selectedEdgeId: edge.id, selectedNodeId: null });
  },
  onPaneClick: () => {
    set({ selectedNodeId: null, selectedEdgeId: null });
  },
  updateNodeData: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...data } } : n)),
    })),
}));