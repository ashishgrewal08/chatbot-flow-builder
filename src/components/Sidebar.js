import { v4 as uuidv4 } from "uuid";

export default function Sidebar({ setNodes }) {

  const addTextNode = () => {
    const newNode = {
      id: uuidv4(),
      type: "textNode",
      position: { x: 250, y: 150 },
      data: { text: "New Message" }
    };

    setNodes((nds) => [...nds, newNode]);
  };

  return (
    <div style={{
      width: 200,
      borderRight: "1px solid #ddd",
      padding: 10
    }}>
      <button onClick={addTextNode}>
        Add Text Node
      </button>
    </div>
  );
}