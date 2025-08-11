 
# linked-3d-flow

A split-pane web application where the **left half** is a [React Flow](https://reactflow.dev/) diagram editor and the **right half** is a [Three.js](https://threejs.org/) scene (via [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction)).  
The two halves are linked through shared state using [Zustand](https://zustand-demo.pmnd.rs/), so changes in the 3D scene or node data can be reflected in both views.

## 📦 Features
- **React Flow Pane** – Visual graph editor to represent nodes and connections.
- **Three.js Pane** – 3D scene with interactive cubes rendered via React Three Fiber.
- **Shared State** – State store powered by Zustand allows bidirectional updates.
- **Extensible** – Easy to add new node types or 3D objects with custom behaviors.

## 🛠 Tech Stack
- [React](https://react.dev/) – Frontend UI library.
- [Vite](https://vitejs.dev/) – Fast build tool and dev server.
- [React Flow](https://reactflow.dev/) – Node-based graph editor.
- [Three.js](https://threejs.org/) – 3D rendering engine.
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) – React renderer for Three.js.
- [Zustand](https://github.com/pmndrs/zustand) – Simple global state management.

## 🚀 Getting Started

### 1. Clone or Download
Download the ZIP (if provided) or clone the repository:
```bash
git clone https://github.com/yourusername/linked-3d-flow.git
cd linked-3d-flow
````

### 2. Install Dependencies

Make sure you have **Node.js 18+** and **npm** or **yarn** installed.

```bash
npm install
# or
yarn install
```

### 3. Run the Development Server

```bash
npm run dev
```

This will start the app at:

```
http://localhost:5173
```

### 4. Build for Production

```bash
npm run build
```

Then preview locally:

```bash
npm run preview
```

## 📂 Project Structure

```
linked-3d-flow/
├── index.html               # Entry HTML
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite config with React plugin
├── src/
│   ├── App.jsx              # Main split-pane layout
│   ├── FlowPane.jsx         # React Flow integration
│   ├── ThreePane.jsx        # React Three Fiber scene
│   ├── store.js             # Zustand store (shared state)
│   ├── main.jsx             # React entrypoint
│   ├── styles.css           # Global styles
└── README.md
```

## 🔄 Linking Between Flow and 3D Scene

The `store.js` holds both:

* `nodes` and their metadata (position, color, etc.)
* `edges` representing links in the flow diagram

Changes in either pane update the shared store so both remain in sync.

## 🧩 Adding New Node Types

1. Add a new entry in `nodes` in `store.js`.
2. Update `ThreePane.jsx` to handle the new type.
3. Optionally add custom controls in the React Flow pane.

## 📜 License

MIT License – feel free to use, modify, and distribute.

---

 
