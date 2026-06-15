import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.outputName || 'output_1');
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      handles={[{ type: 'target', position: Position.Left, id: 'value' }]}
    >
      <label className="node-label">Name
        <input className="node-input" value={name} onChange={e => setName(e.target.value)} />
      </label>
      <label className="node-label">Type
        <select className="node-input" value={type} onChange={e => setType(e.target.value)}>
          <option>Text</option>
          <option>Image</option>
          <option>File</option>
        </select>
      </label>
    </BaseNode>
  );
};
