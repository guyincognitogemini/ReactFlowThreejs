import { Handle, Position } from 'reactflow';
import { useStore } from './store';
import { Card, CardContent, Typography } from '@mui/material';

const NodeCard = ({ id, data, bgColor, children }) => {
  const selectedNodeId = useStore((s) => s.selectedNodeId);
  const isSelected = selectedNodeId === id;

  return (
    <Card
      sx={{
        backgroundColor: bgColor,
        color: 'white',
        border: isSelected ? '2px solid #2196f3' : '2px solid transparent',
        boxShadow: isSelected ? '0 0 10px #2196f3' : 'none',
        width: 150,
        textAlign: 'center',
      }}
    >
      <CardContent sx={{ padding: '10px !important' }}>
        <Typography variant="body2">{data.label}</Typography>
      </CardContent>
      {children}
    </Card>
  );
};

export function CubeNode({ id, data }) {
  return (
    <NodeCard id={id} data={data} bgColor="#ffb74d">
      <Handle type="target" position={Position.Left} />
    </NodeCard>
  );
}

export function RotateNode({ id, data }) {
  return (
    <NodeCard id={id} data={data} bgColor="#81c784">
      <Handle type="source" position={Position.Right} />
    </NodeCard>
  );
}

export function MoveNode({ id, data }) {
  return (
    <NodeCard id={id} data={data} bgColor="#64b5f6">
      <Handle type="source" position={Position.Right} />
    </NodeCard>
  );
}