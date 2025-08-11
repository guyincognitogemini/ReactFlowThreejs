 
# linked-3d-flow

A split-pane web application where the **left half** is a [React Flow](https://reactflow.dev/) diagram editor and the **right half** is a [Three.js](https://threejs.org/) scene (via [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction)).
The two halves are linked through shared state using [Zustand](https://zustand-demo.pmnd.rs/), so changes in the 3D scene or node data can be reflected in both views.

## 📦 Features

- **Interactive Flow Pane** – A visual graph editor where you can connect, disconnect, and select nodes.
- **Live 3D Pane** – A 3D scene that renders a cube whose behavior is controlled by the flow diagram in real-time.
- **Shared State** – A central state store powered by Zustand that keeps both panes perfectly in sync.
- **MUI Styling** – A clean and modern interface built with Material-UI components.
- **Extensible Architecture** – A clear and modular structure that makes it easy to add new node types and 3D behaviors.

## 🛠 Tech Stack

- [React](https://react.dev/) – A JavaScript library for building user interfaces.
- [Vite](https://vitejs.dev/) – A fast build tool and development server.
- [Material-UI (MUI)](https://mui.com/) – A popular React UI framework.
- [React Flow](https://reactflow.dev/) – A library for building node-based editors.
- [Three.js](https://threejs.org/) – A 3D graphics library.
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) – A React renderer for Three.js.
- [Zustand](https://github.com/pmndrs/zustand) – A small, fast, and scalable state-management solution.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/guyincognitogemini/ReactFlowThreejs.git
cd ReactFlowThreejs
```

### 2. Install Dependencies

Make sure you have **Node.js 18+** and **npm** installed.

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

This will start the application at `http://localhost:5173`.

### 4. Build for Production

```bash
npm run build
```

Then preview the production build locally:

```bash
npm run preview
```

## 📂 Project Structure

```
linked-3d-flow/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── App.jsx              # Main split-pane layout (MUI)
│   ├── FlowPane.jsx         # React Flow integration
│   ├── ThreePane.jsx        # React Three Fiber scene
│   ├── store.js             # Zustand store (shared state)
│   ├── customNodes.jsx      # Custom MUI-styled nodes for React Flow
│   ├── main.jsx             # React entrypoint
│   └── styles.css           # Global styles
├── STATUS_LOG.md            # Snapshot of the project's current state
├── BUILD_LOG.md             # Chronological summary of the build process
└── README.md
```

## 🔄 Linking Between the Flow and 3D Panes

The `store.js` file is the heart of the application. It holds the state for both the `nodes` and `edges` in the React Flow pane. When you make a change in the flow diagram (like connecting a "Rotate" node to the "Cube" node), the `ThreePane.jsx` component listens to that change and updates the 3D scene accordingly.

## 🧩 Adding New Node Types

1.  **Create a New Node Component:** In `src/customNodes.jsx`, create a new component for your node (e.g., `PulsateNode`). It should accept `id` and `data` as props and use the `NodeCard` component as a base.
2.  **Add the Node Type to the Flow Pane:** In `src/FlowPane.jsx`, add your new component to the `nodeTypes` object.
3.  **Add the Node to the Store:** In `src/store.js`, add a new node to the `nodes` array in the initial state. Give it a unique `id`, a `type` that matches the key you used in `nodeTypes`, and any `data` it needs.
4.  **Implement the 3D Logic:** In `src/ThreePane.jsx`, update the `Cube` component's `useFrame` hook to check if the cube is connected to your new node type and apply the corresponding behavior.

## 📜 License

MIT License – feel free to use, modify, and distribute.

---

 
