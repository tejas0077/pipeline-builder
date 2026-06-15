import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useState } from 'react';

export const TranslatorNode = ({ id }) => {
  const [lang, setLang] = useState('Spanish');
  return (
    <BaseNode id={id} title="Translator"
      handles={[
        { type: 'target', position: Position.Left, id: 'text' },
        { type: 'source', position: Position.Right, id: 'translation' },
      ]}
    >
      <label className="node-label">Target Language
        <select className="node-input" value={lang} onChange={e => setLang(e.target.value)}>
          <option>Spanish</option><option>French</option><option>Hindi</option><option>German</option><option>Japanese</option>
        </select>
      </label>
    </BaseNode>
  );
};
