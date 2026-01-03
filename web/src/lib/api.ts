import type { Task, CreateTaskInput, UpdateTaskInput, APIResponse, TaskStats } from '@shared/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class APIClient {
  private async fetch<T>(endpoint: string, options?: RequestInit): Promise<APIResponse<T>> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Tasks
  async getTasks(filters?: {
    completed?: boolean;
    priority?: string;
    tags?: string[];
    search?: string;
  }): Promise<Task[]> {
    const params = new URLSearchParams();
    if (filters?.completed !== undefined) params.set('completed', String(filters.completed));
    if (filters?.priority) params.set('priority', filters.priority);
    if (filters?.tags) params.set('tags', filters.tags.join(','));
    if (filters?.search) params.set('search', filters.search);

    const query = params.toString();
    const response = await this.fetch<Task[]>(`/tasks${query ? `?${query}` : ''}`);
    return response.data || [];
  }

  async getTask(id: string): Promise<Task> {
    const response = await this.fetch<Task>(`/tasks/${id}`);
    if (!response.data) throw new Error('Task not found');
    return response.data;
  }

  async createTask(input: CreateTaskInput, analyze = false): Promise<Task> {
    const response = await this.fetch<Task>(`/tasks${analyze ? '?analyze=true' : ''}`, {
      method: 'POST',
      body: JSON.stringify(input),
    });
    if (!response.data) throw new Error('Failed to create task');
    return response.data;
  }

  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    const response = await this.fetch<Task>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    });
    if (!response.data) throw new Error('Failed to update task');
    return response.data;
  }

  async deleteTask(id: string): Promise<void> {
    await this.fetch(`/tasks/${id}`, { method: 'DELETE' });
  }

  async completeTask(id: string): Promise<Task> {
    const response = await this.fetch<Task>(`/tasks/${id}/complete`, {
      method: 'POST',
    });
    if (!response.data) throw new Error('Failed to complete task');
    return response.data;
  }

  async getStats(): Promise<TaskStats> {
    const response = await this.fetch<TaskStats>('/tasks/stats/summary');
    if (!response.data) throw new Error('Failed to get stats');
    return response.data;
  }

  // Files
  async getFile(path: string): Promise<{ path: string; content: string }> {
    const response = await this.fetch<{ path: string; content: string }>(`/files/${path}`);
    if (!response.data) throw new Error('File not found');
    return response.data;
  }

  async getFilePreview(path: string): Promise<{ path: string; preview: string }> {
    const response = await this.fetch<{ path: string; preview: string }>(`/files/${path}/preview`);
    if (!response.data) throw new Error('File not found');
    return response.data;
  }

  // AI
  async getDailyBriefing(): Promise<string> {
    const response = await this.fetch<{ briefing: string }>('/ai/briefing');
    return response.data?.briefing || '';
  }

  async breakdownTask(input: CreateTaskInput): Promise<string[]> {
    const response = await this.fetch<{ subtasks: string[] }>('/ai/breakdown', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    return response.data?.subtasks || [];
  }

  async analyzeTask(input: CreateTaskInput): Promise<{
    estimatedTime?: string;
    suggestedPriority?: 'low' | 'medium' | 'high';
    suggestedDeadline?: string;
  }> {
    const response = await this.fetch<{
      estimatedTime?: string;
      suggestedPriority?: 'low' | 'medium' | 'high';
      suggestedDeadline?: string;
    }>('/ai/analyze', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    return response.data || {};
  }
}

export const api = new APIClient();
