#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import * as fs from 'fs/promises';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  estimate?: string;
  deadline?: string;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
  linkedFiles?: string[];
  aiHelp?: string;
  created: string;
  completedAt?: string;
}

class ObsidianTodoServer {
  private server: Server;
  private vaultPath: string;
  private todoFile: string;

  constructor(vaultPath: string = './vault-example', todoFile: string = 'todos.md') {
    this.vaultPath = vaultPath;
    this.todoFile = path.join(vaultPath, todoFile);
    
    this.server = new Server(
      {
        name: 'obsidian-todolist-mcp',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'create_task',
          description: 'Create a new task in the Obsidian todo list',
          inputSchema: {
            type: 'object',
            properties: {
              title: {
                type: 'string',
                description: 'The task title',
              },
              estimate: {
                type: 'string',
                description: 'Time estimate (e.g., "2h", "30m")',
              },
              deadline: {
                type: 'string',
                description: 'Deadline date (YYYY-MM-DD)',
              },
              priority: {
                type: 'string',
                enum: ['low', 'medium', 'high'],
                description: 'Task priority',
              },
              tags: {
                type: 'array',
                items: { type: 'string' },
                description: 'Tags for categorization',
              },
              linkedFiles: {
                type: 'array',
                items: { type: 'string' },
                description: 'Paths to linked files in the vault',
              },
              notes: {
                type: 'string',
                description: 'Additional notes about the task',
              },
            },
            required: ['title'],
          },
        },
        {
          name: 'list_tasks',
          description: 'List all tasks or filter by status, priority, or tags',
          inputSchema: {
            type: 'object',
            properties: {
              completed: {
                type: 'boolean',
                description: 'Filter by completion status',
              },
              priority: {
                type: 'string',
                enum: ['low', 'medium', 'high'],
                description: 'Filter by priority',
              },
              tags: {
                type: 'array',
                items: { type: 'string' },
                description: 'Filter by tags',
              },
            },
          },
        },
        {
          name: 'update_task',
          description: 'Update an existing task',
          inputSchema: {
            type: 'object',
            properties: {
              taskId: {
                type: 'string',
                description: 'The task ID to update',
              },
              title: {
                type: 'string',
                description: 'New task title',
              },
              completed: {
                type: 'boolean',
                description: 'Mark as completed/incomplete',
              },
              estimate: {
                type: 'string',
                description: 'Time estimate',
              },
              deadline: {
                type: 'string',
                description: 'Deadline date',
              },
              priority: {
                type: 'string',
                enum: ['low', 'medium', 'high'],
                description: 'Task priority',
              },
              tags: {
                type: 'array',
                items: { type: 'string' },
                description: 'Tags',
              },
            },
            required: ['taskId'],
          },
        },
        {
          name: 'delete_task',
          description: 'Delete a task by ID',
          inputSchema: {
            type: 'object',
            properties: {
              taskId: {
                type: 'string',
                description: 'The task ID to delete',
              },
            },
            required: ['taskId'],
          },
        },
        {
          name: 'search_tasks',
          description: 'Search tasks by keywords in title or AI help text',
          inputSchema: {
            type: 'object',
            properties: {
              query: {
                type: 'string',
                description: 'Search query',
              },
            },
            required: ['query'],
          },
        },
        {
          name: 'get_task_stats',
          description: 'Get statistics about tasks (total, completed, overdue, etc.)',
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
      ],
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'create_task':
            return await this.createTask(args);
          
          case 'list_tasks':
            return await this.listTasks(args);
          
          case 'update_task':
            return await this.updateTask(args);
          
          case 'delete_task':
            return await this.deleteTask(args);
          
          case 'search_tasks':
            return await this.searchTasks(args);
          
          case 'get_task_stats':
            return await this.getTaskStats();
          
          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error: any) {
        return {
          content: [{
            type: 'text',
            text: `Error: ${error.message}`,
          }],
          isError: true,
        };
      }
    });
  }

  private async readTasks(): Promise<Task[]> {
    try {
      const content = await fs.readFile(this.todoFile, 'utf-8');
      return this.parseTasks(content);
    } catch (error) {
      console.error('Error reading tasks:', error);
      return [];
    }
  }

  private parseTasks(content: string): Task[] {
    const tasks: Task[] = [];
    const lines = content.split('\n');
    let currentTask: Partial<Task> | null = null;

    for (const line of lines) {
      const taskMatch = line.match(/^- \[([ x])\] (.+)$/);
      
      if (taskMatch) {
        if (currentTask && currentTask.id) {
          tasks.push(currentTask as Task);
        }

        const [, checkmark, titleWithLinks] = taskMatch;
        const completed = checkmark === 'x';
        const { title, linkedFiles, tags } = this.parseTitle(titleWithLinks);

        currentTask = {
          id: uuidv4(),
          title,
          completed,
          linkedFiles,
          tags,
          created: new Date().toISOString(),
        };
      } else if (currentTask && line.trim().startsWith('- **')) {
        const metaMatch = line.match(/- \*\*(.+?):\*\* (.+)$/);
        if (metaMatch) {
          const [, key, value] = metaMatch;
          this.applyMetadata(currentTask, key, value.trim());
        }
      }
    }

    if (currentTask && currentTask.id) {
      tasks.push(currentTask as Task);
    }

    return tasks;
  }

  private parseTitle(titleText: string): { title: string; linkedFiles: string[]; tags: string[] } {
    const linkedFiles: string[] = [];
    const tags: string[] = [];

    const wikilinkRegex = /\[\[([^\]]+)\]\]/g;
    let match;
    while ((match = wikilinkRegex.exec(titleText)) !== null) {
      linkedFiles.push(match[1]);
    }

    const tagRegex = /#(\w+)/g;
    while ((match = tagRegex.exec(titleText)) !== null) {
      tags.push(match[1]);
    }

    const title = titleText
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/#\w+/g, '')
      .trim();

    return { title, linkedFiles, tags };
  }

  private applyMetadata(task: Partial<Task>, key: string, value: string): void {
    switch (key) {
      case 'id':
        task.id = value;
        break;
      case 'estimate':
        task.estimate = value;
        break;
      case 'deadline':
        task.deadline = value;
        break;
      case 'priority':
        if (['low', 'medium', 'high'].includes(value)) {
          task.priority = value as 'low' | 'medium' | 'high';
        }
        break;
      case 'ai-help':
        task.aiHelp = value;
        break;
      case 'created':
        task.created = value;
        break;
      case 'completed':
        task.completedAt = value;
        break;
    }
  }

  private async writeTasks(tasks: Task[]): Promise<void> {
    const content = this.generateMarkdown(tasks);
    await fs.writeFile(this.todoFile, content, 'utf-8');
  }

  private generateMarkdown(tasks: Task[]): string {
    const activeTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);

    let content = '# Todo List\n\n## Active Tasks\n\n';

    for (const task of activeTasks) {
      content += this.taskToMarkdown(task);
    }

    content += '\n## Completed ✓\n\n';

    for (const task of completedTasks) {
      content += this.taskToMarkdown(task);
    }

    return content;
  }

  private taskToMarkdown(task: Task): string {
    const checkbox = task.completed ? '[x]' : '[ ]';
    
    let titleText = task.title;
    if (task.linkedFiles && task.linkedFiles.length > 0) {
      titleText += ' ' + task.linkedFiles.map(f => `[[${f}]]`).join(' ');
    }
    if (task.tags && task.tags.length > 0) {
      titleText += ' ' + task.tags.map(t => `#${t}`).join(' ');
    }

    let markdown = `- ${checkbox} ${titleText}\n`;

    if (task.estimate) markdown += `  - **estimate:** ${task.estimate}\n`;
    if (task.deadline) markdown += `  - **deadline:** ${task.deadline}\n`;
    if (task.priority) markdown += `  - **priority:** ${task.priority}\n`;
    if (task.aiHelp) markdown += `  - **ai-help:** ${task.aiHelp}\n`;
    if (task.created) markdown += `  - **created:** ${task.created}\n`;
    if (task.completedAt) markdown += `  - **completed:** ${task.completedAt}\n`;
    markdown += `  - **id:** ${task.id}\n`;

    markdown += '\n';
    return markdown;
  }

  private async createTask(args: any) {
    const tasks = await this.readTasks();
    
    const newTask: Task = {
      id: uuidv4(),
      title: args.title,
      completed: false,
      estimate: args.estimate,
      deadline: args.deadline,
      priority: args.priority,
      tags: args.tags,
      linkedFiles: args.linkedFiles,
      created: new Date().toISOString(),
    };

    tasks.push(newTask);
    await this.writeTasks(tasks);

    return {
      content: [{
        type: 'text',
        text: `Task created successfully!\n\nID: ${newTask.id}\nTitle: ${newTask.title}\n${newTask.deadline ? `Deadline: ${newTask.deadline}\n` : ''}${newTask.priority ? `Priority: ${newTask.priority}` : ''}`,
      }],
    };
  }

  private async listTasks(args: any) {
    let tasks = await this.readTasks();

    if (args.completed !== undefined) {
      tasks = tasks.filter(t => t.completed === args.completed);
    }
    if (args.priority) {
      tasks = tasks.filter(t => t.priority === args.priority);
    }
    if (args.tags && args.tags.length > 0) {
      tasks = tasks.filter(t => t.tags?.some(tag => args.tags.includes(tag)));
    }

    const taskList = tasks.map(t => 
      `[${t.completed ? 'x' : ' '}] ${t.title} (${t.id})\n  Priority: ${t.priority || 'none'} | Deadline: ${t.deadline || 'none'}`
    ).join('\n\n');

    return {
      content: [{
        type: 'text',
        text: `Found ${tasks.length} task(s):\n\n${taskList || 'No tasks found.'}`,
      }],
    };
  }

  private async updateTask(args: any) {
    const tasks = await this.readTasks();
    const taskIndex = tasks.findIndex(t => t.id === args.taskId);

    if (taskIndex === -1) {
      throw new Error(`Task not found: ${args.taskId}`);
    }

    const updatedTask = { ...tasks[taskIndex] };
    
    if (args.title !== undefined) updatedTask.title = args.title;
    if (args.completed !== undefined) {
      updatedTask.completed = args.completed;
      if (args.completed && !tasks[taskIndex].completed) {
        updatedTask.completedAt = new Date().toISOString();
      }
    }
    if (args.estimate !== undefined) updatedTask.estimate = args.estimate;
    if (args.deadline !== undefined) updatedTask.deadline = args.deadline;
    if (args.priority !== undefined) updatedTask.priority = args.priority;
    if (args.tags !== undefined) updatedTask.tags = args.tags;

    tasks[taskIndex] = updatedTask;
    await this.writeTasks(tasks);

    return {
      content: [{
        type: 'text',
        text: `Task updated successfully!\n\nID: ${updatedTask.id}\nTitle: ${updatedTask.title}\nCompleted: ${updatedTask.completed}`,
      }],
    };
  }

  private async deleteTask(args: any) {
    const tasks = await this.readTasks();
    const initialLength = tasks.length;
    const filteredTasks = tasks.filter(t => t.id !== args.taskId);

    if (filteredTasks.length === initialLength) {
      throw new Error(`Task not found: ${args.taskId}`);
    }

    await this.writeTasks(filteredTasks);

    return {
      content: [{
        type: 'text',
        text: `Task deleted successfully! (ID: ${args.taskId})`,
      }],
    };
  }

  private async searchTasks(args: any) {
    const tasks = await this.readTasks();
    const query = args.query.toLowerCase();
    
    const matchedTasks = tasks.filter(t =>
      t.title.toLowerCase().includes(query) ||
      t.aiHelp?.toLowerCase().includes(query)
    );

    const taskList = matchedTasks.map(t => 
      `[${t.completed ? 'x' : ' '}] ${t.title} (${t.id})`
    ).join('\n');

    return {
      content: [{
        type: 'text',
        text: `Found ${matchedTasks.length} task(s) matching "${args.query}":\n\n${taskList || 'No tasks found.'}`,
      }],
    };
  }

  private async getTaskStats() {
    const tasks = await this.readTasks();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const stats = {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length,
      active: tasks.filter(t => !t.completed).length,
      overdue: tasks.filter(t => 
        !t.completed && t.deadline && new Date(t.deadline) < today
      ).length,
      highPriority: tasks.filter(t => !t.completed && t.priority === 'high').length,
    };

    return {
      content: [{
        type: 'text',
        text: `Task Statistics:

Total Tasks: ${stats.total}
Active Tasks: ${stats.active}
Completed Tasks: ${stats.completed}
Overdue Tasks: ${stats.overdue}
High Priority: ${stats.highPriority}

Completion Rate: ${stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%`,
      }],
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Obsidian Todo MCP Server running on stdio');
  }
}

// Start the server
const server = new ObsidianTodoServer(
  process.env.VAULT_PATH || './vault-example'
);
server.run().catch(console.error);
