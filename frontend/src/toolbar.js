import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      <div className="toolbar-title">Nodes</div>
      <div className="toolbar-nodes">
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='summarizer' label='Summarizer' />
        <DraggableNode type='translator' label='Translator' />
        <DraggableNode type='api' label='API Request' />
        <DraggableNode type='database' label='Database' />
        <DraggableNode type='filter' label='Filter' />
      </div>
    </div>
  );
};
