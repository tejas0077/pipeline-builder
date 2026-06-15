import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const DatabaseNode = ({ id }) => {
  const [table, setTable] = useState('');
  return (
    <BaseNode id={id} title="Database Query"
      handles={[
        { type: 'target', position: Position.Left, id: 'query' },
        { type: 'source', position: Position.Right, id: 'results' },
      ]}
    >
      <label className="node-label">Table
        <input className="node-input" value={table} onChange={e => setTable(e.target.value)} placeholder="e.g. customers" />
      </label>
    </BaseNode>
  );
};
