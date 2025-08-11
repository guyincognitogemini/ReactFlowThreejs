import ReactFlow, { Controls, Background } from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from './store';
import { CubeNode, RotateNode, MoveNode } from './customNodes';

const nodeTypes = {
  cube: CubeNode,
  rotate: RotateNode,
  move: MoveNode,
};

export function FlowPane() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    onEdgeClick,
    onPaneClick,
    selectedEdgeId,
  } = useStore();

  const styledEdges = edges.map((edge) => ({
    ...edge,
    style: {
      ...edge.style,
      strokeWidth: selectedEdgeId === edge.id ? 3 : 1.5,
    },
  }));

  return (
    <ReactFlow
      nodes={nodes}
      edges={styledEdges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onNodeClick={onNodeClick}
      onEdgeClick={onEdgeClick}
      onPaneClick={onPaneClick}
      nodeTypes={nodeTypes}
      fitView
    >
      <Controls />
      <Background color="#aaa" gap={16} />
    </ReactFlow>
  );
}