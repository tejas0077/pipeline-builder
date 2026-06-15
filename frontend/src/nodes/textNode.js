import { useState, useMemo } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');

  const variables = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...text.matchAll(regex)].map(m => m[1]);
    return [...new Set(matches)];
  }, [text]);

  const width = Math.max(260, Math.min(520, 260 + text.length * 3));
  const minHeight = Math.max(160, 130 + Math.ceil(text.length / 40) * 20 + variables.length * 28);

  const handles = [
    ...variables.map((v, i) => ({
      type: 'target',
      position: Position.Left,
      id: v,
      style: { top: `${80 + i * 28}px` },
    })),
    { type: 'source', position: Position.Right, id: 'output' },
  ];

  return (
    <BaseNode id={id} title="Text" handles={handles} style={{ width, minHeight }}>
      <label className="node-label">Text
        <textarea
          className="node-textarea"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder='Use {{ variable }} to create input handles'
          style={{ minHeight: Math.max(70, minHeight - 90) }}
        />
      </label>
      {variables.length > 0 && (
        <div className="node-vars">Variables: {variables.join(', ')}</div>
      )}
    </BaseNode>
  );
};
