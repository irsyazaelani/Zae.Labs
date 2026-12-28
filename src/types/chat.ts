import { AttachedFile } from "@/components/ui/ai-mascot-input";
import type { TraceNode } from "@/components/ui/ai-thinking-and-tool-calls";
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
  effort?: string;
  useWebSearch?: boolean;
  attachedFile?: AttachedFile | null;
  attachedFiles?: AttachedFile[];
  isStreaming?: boolean;
  /** When the request was sent, for the elapsed time while it works. */
  startedAt?: number;
  /** What the assistant did for this reply: thinking, searches, files read. */
  trace?: TraceNode[];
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
