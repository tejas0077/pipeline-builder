import { Handle, useReactFlow } from 'reactflow';

export const BaseNode = ({ id, title, handles = [], children, style = {} }) => {
  const { deleteElements } = useReactFlow();

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  return (
    <div className="base-node" style={style}>
      <button className="node-delete-btn" onClick={handleDelete} title="Delete node">
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M1 1L7 7M7 1L1 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>

      {handles.map((handle, i) => (
        <Handle
          key={`${id}-${handle.id}-${i}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={handle.style || {}}
        />
      ))}

      <div className="node-header">
        <span className="node-title">{title}</span>
      </div>

      <div className="node-body">
        {children}
      </div>
    </div>
  );
};
