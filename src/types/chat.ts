import { AttachedFile } from "@/components/ui/ai-mascot-input";
import { ComposerMode } from "@/components/ui/ai-prompt-composer-with-model-selector";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  modelId?: string;
  modelName?: string;
  modelProvider?: string;
  modelBadgeColor?: string;
  mode?: ComposerMode;
  autoMode?: boolean;
  effort?: string;
  useWebSearch?: boolean;
  attachedFile?: AttachedFile | null;
  attachedFiles?: AttachedFile[];
  isStreaming?: boolean;
}

export interface ChatProject {
  id: string;
  name: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  title: string;
  updatedAt: string;
  projectId?: string;
  messages: ChatMessage[];
}
