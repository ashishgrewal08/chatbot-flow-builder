import { Handle, Position } from "reactflow";

export default function TextNode({ data }) {

  return (
    <div style={{
      padding: 10,
      border: "1px solid black",
      borderRadius: 5,
      background: "white",
      minWidth: 150
    }}>
      <Handle type="target" position={Position.Top} />

      <div>
        <strong>Text Message</strong>
        <p>{data.text}</p>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}