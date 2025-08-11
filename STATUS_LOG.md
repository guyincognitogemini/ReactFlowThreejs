# Project Status Log

## Last Updated: 2025-08-10

This document provides a snapshot of the current state of the `linked-3d-flow` application.

### 1. Core Architecture

- **Frontend:** React 18 with Vite
- **UI Library:** Material-UI (MUI)
- **State Management:** Zustand
- **Diagramming:** React Flow
- **3D Rendering:** Three.js via React Three Fiber

The application is structured as a split-pane interface with a React Flow editor on the left and a Three.js scene on the right. State is shared between the two panes using a central Zustand store (`src/store.js`).

### 2. Current Features & Functionality

- **Split-Pane Layout:** A stable, two-panel layout managed by MUI's `Box` and `Stack` components.
- **React Flow Pane:**
    - Displays three custom nodes: "Cube" (orange), "Rotate" (green), and "Move" (blue).
    - Nodes are styled using MUI `Card` components.
    - Edges are animated and colored to match their source node.
    - Supports deleting and reconnecting edges.
    - UI controls for zoom and pan are available.
- **Three.js Pane:**
    - Renders a single brown cube.
    - The cube's rotation and vertical movement are controlled by the connections in the React Flow pane.
- **State Management:**
    - The Zustand store manages the state of nodes, edges, and the selected element.
    - Changes in the React Flow pane (e.g., connecting/disconnecting nodes) are reflected in the 3D scene.

### 3. UI/UX State

- **Styling:** The UI is styled with Material-UI, providing a clean and modern look.
- **Selection:**
    - Selected nodes are highlighted with a high-contrast blue border and glow.
    - Selected edges are highlighted by an increased stroke width.
- **Interactivity:** The application is interactive, allowing users to manipulate the graph and see the immediate effect in the 3D view.

### 4. Known Issues & Next Steps

- **No Properties Panel:** There is currently no way to edit the properties of the nodes (e.g., rotation speed, movement amplitude) from the UI. The next logical step is to implement a properties panel that appears when a node is selected.
- **Limited Node Types:** The application only has three hard-coded node types. Future work could involve adding the ability to create new nodes dynamically.

### 5. Git Repository Status

- **Repository:** The project is under Git version control.
- **Remote:** The local repository is connected to the following GitHub remote: `https://github.com/guyincognitogemini/ReactFlowThreejs`
- **Branch:** The current working branch is `master`.
