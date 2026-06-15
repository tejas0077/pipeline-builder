import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const FilterNode = ({ id }) => {
  const [condition, setCondition] = useState('');
  return (
    <BaseNode id={id} title="Filter"
      handles={[
        { type: 'target', position: Position.Left, id: 'input' },
        { type: 'source', position: Position.Right, id: 'true', style: { top: '38%' } },
        { type: 'source', position: Position.Right, id: 'false', style: { top: '68%' } },
      ]}
    >
      <label className="node-label">Condition
        <input className="node-input" value={condition} onChange={e => setCondition(e.target.value)} placeholder="e.g. score > 80" />
      </label>
      <div className="node-vars" style={{fontSize:'10px',marginTop:4}}>→ true / false outputs</div>
    </BaseNode>
  );
};
