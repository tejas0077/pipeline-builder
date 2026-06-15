import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const APINode = ({ id }) => {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  return (
    <BaseNode id={id} title="API Request"
      handles={[
        { type: 'target', position: Position.Left, id: 'payload' },
        { type: 'source', position: Position.Right, id: 'response' },
      ]}
    >
      <label className="node-label">Method
        <select className="node-input" value={method} onChange={e => setMethod(e.target.value)}>
          <option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option>
        </select>
      </label>
      <label className="node-label">Endpoint
        <input className="node-input" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://api.example.com" />
      </label>
    </BaseNode>
  );
};
