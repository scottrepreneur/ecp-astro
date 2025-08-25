import React from 'react';
import ReactDOM from 'react-dom/client';
import { CommentsEmbed } from '@ecp.eth/sdk/embed';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface MountProps {
  uri?: string;
  useCurrentUrl?: boolean;
  theme?: any;
  rootId: string;
}

const queryClient = new QueryClient();

function CommentsEmbedWrapper({ uri, useCurrentUrl, theme }: Omit<MountProps, 'rootId'>) {
  const finalUri = useCurrentUrl && typeof window !== 'undefined'
    ? new URL(window.location.href)
    : uri 
      ? new URL(uri)
      : new URL('https://example.com');

  return (
    <QueryClientProvider client={queryClient}>
      <CommentsEmbed
        uri={finalUri}
        theme={theme}
      />
    </QueryClientProvider>
  );
}

export function mountCommentsEmbed(props: MountProps) {
  const { rootId, ...componentProps } = props;
  const element = document.getElementById(rootId);
  
  if (element) {
    const root = ReactDOM.createRoot(element);
    root.render(
      <React.StrictMode>
        <CommentsEmbedWrapper {...componentProps} />
      </React.StrictMode>
    );
  }
}