import Anthropic from '@anthropic-ai/sdk';
import type { Task, AIAssistanceResponse, CreateTaskInput } from '../../../shared/types';

export class ClaudeService {
  private client: Anthropic | null;
  private isAvailable: boolean;

  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey || apiKey === 'your_api_key_here') {
      console.warn('⚠️  ANTHROPIC_API_KEY not configured - AI features will be disabled');
      this.client = null;
      this.isAvailable = false;
    } else {
      this.client = new Anthropic({ apiKey });
      this.isAvailable = true;
      console.log('✓ Claude AI features enabled');
    }
  }

  isEnabled(): boolean {
    return this.isAvailable;
  }

  /**
   * Generate AI assistance suggestion for a task
   */
  async generateAIAssistance(task: CreateTaskInput): Promise<string> {
    if (!this.isAvailable || !this.client) {
      return '';
    }
    
    try {
      const prompt = this.buildAssistancePrompt(task);
      
      const message = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 300,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const content = message.content[0];
      if (content.type === 'text') {
        return content.text.trim();
      }
      
      return 'AI assistance not available for this task.';
    } catch (error) {
      console.error('Error generating AI assistance:', error);
      return 'AI assistance temporarily unavailable.';
    }
  }

  /**
   * Analyze a task and suggest time estimate, priority, and deadline
   */
  async analyzeTask(task: CreateTaskInput): Promise<{
    estimatedTime?: string;
    suggestedPriority?: 'low' | 'medium' | 'high';
    suggestedDeadline?: string;
  }> {
    if (!this.isAvailable || !this.client) {
      return {};
    }
    
    try {
      const prompt = `Analyze this task and provide suggestions:

Task: ${task.title}
${task.notes ? `Notes: ${task.notes}` : ''}
${task.tags ? `Tags: ${task.tags.join(', ')}` : ''}

Provide:
1. Estimated time (format: Xh or Xm, e.g., "2h" or "30m")
2. Priority level (low/medium/high)
3. Suggested deadline (YYYY-MM-DD format, within next 2 weeks)

Respond in JSON format:
{
  "estimatedTime": "2h",
  "suggestedPriority": "medium",
  "suggestedDeadline": "2026-01-15"
}`;

      const message = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const content = message.content[0];
      if (content.type === 'text') {
        const jsonMatch = content.text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      }
      
      return {};
    } catch (error) {
      console.error('Error analyzing task:', error);
      return {};
    }
  }

  /**
   * Generate a daily briefing of tasks
   */
  async generateDailyBriefing(tasks: Task[]): Promise<string> {
    if (!this.isAvailable || !this.client) {
      const active = tasks.filter(t => !t.completed).length;
      const completed = tasks.filter(t => t.completed).length;
      return `You have ${active} active task${active !== 1 ? 's' : ''} and ${completed} completed task${completed !== 1 ? 's' : ''}. AI briefing requires Claude API key.`;
    }
    
    try {
      const activeTasks = tasks.filter(t => !t.completed);
      const overdueTasks = activeTasks.filter(t => 
        t.deadline && new Date(t.deadline) < new Date()
      );
      
      const prompt = `Generate a brief daily briefing for these tasks:

Active Tasks: ${activeTasks.length}
Overdue Tasks: ${overdueTasks.length}

Tasks:
${activeTasks.slice(0, 10).map(t => 
  `- ${t.title} (${t.priority || 'medium'} priority, ${t.deadline ? 'due ' + t.deadline : 'no deadline'})`
).join('\n')}

Provide:
1. A motivating greeting
2. Overview of task load
3. Suggestions for task prioritization
4. Key focus areas for today

Keep it concise (3-4 sentences).`;

      const message = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const content = message.content[0];
      if (content.type === 'text') {
        return content.text.trim();
      }
      
      return 'Your daily briefing is ready. You have tasks to complete!';
    } catch (error) {
      console.error('Error generating daily briefing:', error);
      return 'Daily briefing temporarily unavailable.';
    }
  }

  /**
   * Break down a complex task into subtasks
   */
  async breakdownTask(task: CreateTaskInput): Promise<string[]> {
    if (!this.isAvailable || !this.client) {
      return [];
    }
    
    try {
      const prompt = `Break down this task into 3-5 actionable subtasks:

Task: ${task.title}
${task.notes ? `Notes: ${task.notes}` : ''}

Provide a numbered list of specific, actionable subtasks.`;

      const message = await this.client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        messages: [{
          role: 'user',
          content: prompt
        }]
      });

      const content = message.content[0];
      if (content.type === 'text') {
        const lines = content.text.split('\n')
          .filter(line => /^\d+\./.test(line.trim()))
          .map(line => line.replace(/^\d+\.\s*/, '').trim());
        return lines;
      }
      
      return [];
    } catch (error) {
      console.error('Error breaking down task:', error);
      return [];
    }
  }

  private buildAssistancePrompt(task: CreateTaskInput): string {
    return `Analyze this task and explain specifically how AI (like Claude) can help complete it:

Task: ${task.title}
${task.notes ? `Notes: ${task.notes}` : ''}
${task.tags ? `Tags: ${task.tags.join(', ')}` : ''}
${task.estimate ? `Estimated time: ${task.estimate}` : ''}

Provide a concise, specific suggestion (1-2 sentences) focusing on:
- Code generation/review
- Research and summarization
- Draft creation
- Error debugging
- Planning and brainstorming
- Or other relevant AI assistance

Be specific about HOW AI can help, not just that it can help.`;
  }
}
