import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || 'input_1');
  const [type, setType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      handles={[{ type: 'source', position: Position.Right, id: 'value' }]}
    >
      <label className="node-label">Name
        <input className="node-input" value={name} onChange={e => setName(e.target.value)} />
      </label>
      <label className="node-label">Type
        <select className="node-input" value={type} onChange={e => setType(e.target.value)}>
          <option>Text</option>
          <option>File</option>
          <option>Number</option>
        </select>
      </label>
    </BaseNode>
  );
};
