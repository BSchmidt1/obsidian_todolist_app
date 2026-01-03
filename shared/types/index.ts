// Shared TypeScript types for the entire application

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  estimate?: string; // e.g., "2h", "30m", "1d"
  deadline?: string; // ISO date string
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  linkedFiles?: string[]; // Obsidian wikilinks
  aiHelp?: string; // AI-generated suggestion
  created: string; // ISO date string
  completedAt?: string; // ISO date string
  subtasks?: SubTask[];
  notes?: string;
  timeTracked?: number; // minutes
  recurring?: RecurringConfig;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface RecurringConfig {
  frequency: 'daily' | 'weekly' | 'monthly';
  interval: number; // every X days/weeks/months
  endDate?: string;
}

export interface LinkedFile {
  path: string;
  title: string;
  preview?: string; // First few lines or summary
  type: 'markdown' | 'image' | 'pdf' | 'other';
}

export interface VaultFile {
  path: string;
  name: string;
  content: string;
  lastModified: string;
}

export interface AIAssistanceResponse {
  taskId: string;
  suggestion: string;
  confidence: number; // 0-1
  suggestedEstimate?: string;
  suggestedPriority?: 'low' | 'medium' | 'high';
  suggestedDeadline?: string;
}

export interface TaskFilter {
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  searchQuery?: string;
  dueBefore?: string;
  dueAfter?: string;
}

export interface TaskStats {
  total: number;
  completed: number;
  overdue: number;
  dueToday: number;
  dueThisWeek: number;
  totalEstimatedTime: number; // minutes
  totalTimeSpent: number; // minutes
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface CreateTaskInput {
  title: string;
  estimate?: string;
  deadline?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  linkedFiles?: string[];
  notes?: string;
}

export interface UpdateTaskInput extends Partial<CreateTaskInput> {
  completed?: boolean;
  aiHelp?: string;
}

// MCP Server types
export interface MCPTaskOperation {
  operation: 'create' | 'update' | 'delete' | 'complete' | 'list';
  taskId?: string;
  data?: any;
}

export interface MCPResponse {
  success: boolean;
  data?: any;
  error?: string;
}
