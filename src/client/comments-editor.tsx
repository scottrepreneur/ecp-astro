import React, { useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { Editor, type EditorRef } from '@ecp.eth/react-editor/editor';
import { 
  useIndexerSuggestions, 
  usePinataUploadFiles 
} from '@ecp.eth/react-editor/hooks';
import { extractReferences } from '@ecp.eth/react-editor/extract-references';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface MountProps {
  editorConfig?: any;
  onSubmit?: (content: any, references: any[]) => void;
  rootId: string;
}

const queryClient = new QueryClient();

function CommentsEditorWrapper({ 
  editorConfig = {}, 
  onSubmit 
}: Omit<MountProps, 'rootId'>) {
  const editorRef = useRef<EditorRef>(null);
  const suggestions = useIndexerSuggestions();
  
  const uploads = editorConfig.pinataGatewayUrl ? usePinataUploadFiles({
    pinataGatewayUrl: editorConfig.pinataGatewayUrl,
    generateUploadUrl: async (filename: string) => {
      return editorConfig.uploadUrl || `${editorConfig.pinataGatewayUrl}/files/${filename}`;
    },
  }) : undefined;

  const handleSubmit = () => {
    if (editorRef.current?.editor) {
      const content = editorRef.current.editor.getJSON();
      const references = extractReferences(content);
      
      if (onSubmit) {
        onSubmit(content, references);
      } else {
        // Default submission logic
        console.log('Comment submitted:', { content, references });
      }
      
      // Clear editor after submission
      editorRef.current.editor.commands.clearContent();
    }
  };

  const editorProps: any = {
    ref: editorRef,
    placeholder: editorConfig.placeholder || "Write your comment...",
    suggestions,
    autoFocus: editorConfig.autoFocus
  };

  if (uploads) {
    editorProps.uploads = uploads;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="ecp-editor-wrapper">
        <Editor {...editorProps} />
        <div className="ecp-editor-actions">
          <button 
            onClick={handleSubmit}
            className="ecp-submit-btn"
          >
            Submit Comment
          </button>
        </div>
      </div>
    </QueryClientProvider>
  );
}

export function mountCommentsEditor(props: MountProps) {
  const { rootId, ...componentProps } = props;
  const element = document.getElementById(rootId);
  
  if (element) {
    const root = ReactDOM.createRoot(element);
    root.render(
      <React.StrictMode>
        <CommentsEditorWrapper {...componentProps} />
      </React.StrictMode>
    );
  }
}