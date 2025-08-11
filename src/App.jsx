import { FlowPane } from './FlowPane';
import { ThreePane } from './ThreePane';
import { Box, Stack } from '@mui/material';

export default function App() {
  return (
    <Stack direction="row" sx={{ height: '100vh' }}>
      <Box sx={{ flex: 1, borderRight: '1px solid #ccc' }}>
        <FlowPane />
      </Box>
      <Box sx={{ flex: 1 }}>
        <ThreePane />
      </Box>
    </Stack>
  );
}