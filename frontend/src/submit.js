import { useStore } from './store';
import { shallow } from 'zustand/shallow';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    (state) => ({ nodes: state.nodes, edges: state.edges }),
    shallow
  );

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append('pipeline', JSON.stringify({ nodes, edges }));

      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to parse pipeline');
      }

      alert(
        `Pipeline Analysis\n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes ✓' : 'No ✗ (contains a cycle)'}`
      );
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <div className="submit-area">
      <button className="submit-btn" onClick={handleSubmit}>
        Analyze Pipeline
      </button>
    </div>
  );
};
