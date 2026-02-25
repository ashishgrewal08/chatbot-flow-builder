import { useState, useEffect } from "react";

export default function SettingsPanel({ selectedNode, setNodes }) {

  const [text, setText] = useState("");

  useEffect(() => {
    setText(selectedNode.data.text);
  }, [selectedNode]);

  const handleChange = (e) => {
    setText(e.target.value);

    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNode.id
          ? { ...node, data: { ...node.data, text: e.target.value } }
          : node
      )
    );
  };

  return (
    <div style={{
      width: 250,
      borderLeft: "1px solid #ddd",
      padding: 10
    }}>
      <h3>Settings Panel</h3>
      <textarea
        value={text}
        onChange={handleChange}
        rows={5}
        style={{ width: "100%" }}
      />
    </div>
  );
}