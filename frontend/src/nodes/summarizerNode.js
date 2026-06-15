import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const SummarizerNode = ({ id }) => {
  const [style, setStyle] = useState('Concise');
  return (
    <BaseNode id={id} title="Summarizer"
      handles={[
        { type: 'target', position: Position.Left, id: 'text' },
        { type: 'source', position: Position.Right, id: 'summary' },
      ]}
    >
      <label className="node-label">Style
        <select className="node-input" value={style} onChange={e => setStyle(e.target.value)}>
          <option>Concise</option><option>Detailed</option><option>Bullet Points</option>
        </select>
      </label>
    </BaseNode>
  );
};
