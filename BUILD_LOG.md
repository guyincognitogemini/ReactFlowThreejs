# Build Log

## Last Updated: 2025-08-10

This document provides a chronological summary of the steps taken to build the `linked-3d-flow` application.

### 1. Initial Setup & Scaffolding

- The project was initialized as a standard React application using Vite.
- The initial file structure was created, including `index.html`, `package.json`, and the `src` directory.

### 2. Core Dependencies Installed

- `react` and `react-dom` for the core application.
- `reactflow` for the diagramming pane.
- `three`, `@react-three/fiber`, and `@react-three/drei` for the 3D scene.
- `zustand` for global state management.

### 3. Initial Implementation

- A basic split-pane layout was created using `div` elements.
- The `FlowPane` and `ThreePane` components were created to render the React Flow editor and the Three.js scene, respectively.
- A Zustand store was set up to share node and edge data between the two panes.
- Initial logic was implemented to render a cube in the 3D scene based on the node data.

### 4. Interactivity & Styling

- The application was made interactive by allowing the connections in the React Flow pane to control the behavior of the cube in the 3D scene.
- Custom nodes were created to provide a more polished look and to enable proper edge anchoring.
- The ability to delete and reconnect edges was added.

### 5. MUI Integration

- Material-UI (`@mui/material`, `@emotion/react`, `@emotion/styled`) was installed to provide a more robust and professional UI.
- The main layout was refactored to use MUI's `Box` and `Stack` components.
- The custom nodes were rebuilt using MUI's `Card` component, which resolved issues with selection state and styling.
- A high-contrast blue highlight was added for selected nodes to ensure visibility.

### 6. Git Repository Initialization

- A Git repository was initialized for the project.
- A `.gitignore` file was created to exclude `node_modules` and other build artifacts.
- The initial project state was committed.
- The local repository was connected to a remote GitHub repository, and the initial commit was pushed.
