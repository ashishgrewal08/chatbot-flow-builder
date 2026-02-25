import React, { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
  Handle,
  Position
} from "reactflow";
import "reactflow/dist/style.css";
import { v4 as uuidv4 } from "uuid";

/* =========================
   Custom Text Node
========================= */

const TextNode = ({ id, data, selected }) => {
  return (
    <div
      style={{
        padding: 10,
        border: selected ? "2px solid #007bff" : "1px solid #333",
        borderRadius: 5,
        background: "white",
        minWidth: 180
      }}
    >
      {/* Target Handle (Incoming) */}
      <Handle type="target" position={Position.Top} />

      <div>
        <strong>Text Message</strong>
        <p style={{ margin: "5px 0" }}>{data.text}</p>
      </div>

      {/* Source Handle (Outgoing) */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

const nodeTypes = {
  textNode: TextNode
};


export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  
  const onConnect = useCallback(
    (params) => {
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
  );

  
  const addTextNode = () => {
    const newNode = {
      id: uuidv4(),
      type: "textNode",
      position: {
        x: Math.random() * 400,
        y: Math.random() * 400
      },
      data: { text: "New Message" }
    };

    setNodes((nds) => [...nds, newNode]);
  };

  

  const onNodeClick = (_, node) => {
    setSelectedNode(node);
  };

  

  const updateNodeText = (value) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNode.id
          ? { ...node, data: { ...node.data, text: value } }
          : node
      )
    );
  };

  

  // 
  const handleSave = () => {
  if (nodes.length === 0) {
    alert("Flow is empty!");
    return;
  }

  const nodesWithNoIncoming = nodes.filter(
    (node) => !edges.some((edge) => edge.target === node.id)
  );

  if (nodesWithNoIncoming.length !== 1) {
    alert("Flow must have exactly ONE starting node.");
    return;
  }

  alert("Flow Saved Successfully!");
};

  /* =========================
     UI
  ========================= */

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* Sidebar */}
      <div
        style={{
          width: 200,
          borderRight: "1px solid #ddd",
          padding: 10
        }}
      >
        <h3 className="sidebar">Nodes Panel</h3>
        <button className="add-btn" onClick={addTextNode}>
          Add Text Node
        </button>

        <button className="save-btn" onClick={handleSave}>
          Save Flow
        </button>
      </div>

      {/* Flow Canvas */}
      <div style={{ flex: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      {/* Settings Panel */}
      {selectedNode && (
        <div
          style={{
            width: 250,
            borderLeft: "1px solid #ddd",
            padding: 10
          }}
        >
          <h3>Settings Panel</h3>
          <textarea
            rows={5}
            style={{ width: "100%" }}
            value={
              nodes.find((n) => n.id === selectedNode.id)?.data.text || ""
            }
            onChange={(e) => updateNodeText(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}