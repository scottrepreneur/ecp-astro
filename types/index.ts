export interface ThemeConfig {
  mode?: 'light' | 'dark' | 'auto';
  primaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  fontFamily?: string;
}

export interface EditorConfig {
  placeholder?: string;
  autoFocus?: boolean;
  maxLength?: number;
  allowUploads?: boolean;
  uploadUrl?: string;
  pinataGatewayUrl?: string;
  allowedMimeTypes?: string[];
  maxFileSize?: number;
}

export interface EthereumCommentsProps {
  uri?: string;
  useCurrentUrl?: boolean;
  theme?: ThemeConfig;
  showEditor?: boolean;
  editorConfig?: EditorConfig;
  className?: string;
  containerStyle?: Record<string, string>;
}

export interface EthereumCommentsEmbedProps {
  uri?: string;
  useCurrentUrl?: boolean;
  theme?: ThemeConfig;
  className?: string;
}

export interface EthereumCommentsEditorProps {
  editorConfig?: EditorConfig;
  onSubmit?: (content: any, references: any[]) => void;
  className?: string;
}