import fs from 'fs/promises';
import path from 'path';
import MarkdownIt from 'markdown-it';
import { v4 as uuidv4 } from 'uuid';
import type { Task, CreateTaskInput, UpdateTaskInput } from '../../../shared/types';

const md = new MarkdownIt();

export class ObsidianParser {
  private vaultPath: string;
  private todoFilePath: string;

  constructor(vaultPath: string, todoFileName: string = 'todos.md') {
    this.vaultPath = vaultPath;
    this.todoFilePath = path.join(vaultPath, todoFileName);
  }

  /**
   * Parse the todos.md file and extract all tasks
   */
  async parseTasks(): Promise<Task[]> {
    try {
      const content = await fs.readFile(this.todoFilePath, 'utf-8');
      return this.parseTasksFromContent(content);
    } catch (error) {
      console.error('Error reading todo file:', error);
      return [];
    }
  }

  /**
   * Parse tasks from markdown content
   */
  parseTasksFromContent(content: string): Task[] {
    const tasks: Task[] = [];
    const lines = content.split('\n');
    let currentTask: Partial<Task> | null = null;
    let inCompletedSection = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Check for section headers
      if (line.startsWith('## Completed')) {
        inCompletedSection = true;
        continue;
      } else if (line.startsWith('##') && !line.includes('Completed')) {
        inCompletedSection = false;
      }

      // Match task lines: - [ ] or - [x]
      const taskMatch = line.match(/^- \[([ x])\] (.+)$/);
      
      if (taskMatch) {
        // Save previous task if exists
        if (currentTask && currentTask.id) {
          tasks.push(currentTask as Task);
        }

        const [, checkmark, titleWithLinks] = taskMatch;
        const completed = checkmark === 'x';

        // Extract title and linked files
        const { title, linkedFiles, tags } = this.parseTitle(titleWithLinks);

        currentTask = {
          id: uuidv4(), // Will be replaced if found in metadata
          title,
          completed: completed || inCompletedSection,
          linkedFiles,
          tags,
          created: new Date().toISOString(),
        };
      } else if (currentTask && line.trim().startsWith('- **')) {
        // Parse metadata lines
        const metaMatch = line.match(/- \*\*(.+?):\*\* (.+)$/);
        if (metaMatch) {
          const [, key, value] = metaMatch;
          this.applyMetadata(currentTask, key, value.trim());
        }
      }
    }

    // Add the last task
    if (currentTask && currentTask.id) {
      tasks.push(currentTask as Task);
    }

    return tasks;
  }

  /**
   * Parse title to extract wikilinks and tags
   */
  private parseTitle(titleText: string): { 
    title: string; 
    linkedFiles: string[]; 
    tags: string[];
  } {
    const linkedFiles: string[] = [];
    const tags: string[] = [];

    // Extract wikilinks [[file]]
    const wikilinkRegex = /\[\[([^\]]+)\]\]/g;
    let match;
    while ((match = wikilinkRegex.exec(titleText)) !== null) {
      linkedFiles.push(match[1]);
    }

    // Extract tags #tag
    const tagRegex = /#(\w+)/g;
    while ((match = tagRegex.exec(titleText)) !== null) {
      tags.push(match[1]);
    }

    // Clean title (remove wikilinks and tags)
    const title = titleText
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/#\w+/g, '')
      .trim();

    return { title, linkedFiles, tags };
  }

  /**
   * Apply metadata to task object
   */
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
      case 'tags':
        task.tags = value.split(',').map(t => t.trim());
        break;
    }
  }

  /**
   * Write tasks back to the todos.md file
   */
  async writeTasks(tasks: Task[]): Promise<void> {
    const content = this.generateMarkdown(tasks);
    await fs.writeFile(this.todoFilePath, content, 'utf-8');
  }

  /**
   * Generate markdown content from tasks
   */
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

  /**
   * Convert a task to markdown format
   */
  private taskToMarkdown(task: Task): string {
    const checkbox = task.completed ? '[x]' : '[ ]';
    
    // Build title with wikilinks and tags
    let titleText = task.title;
    if (task.linkedFiles && task.linkedFiles.length > 0) {
      titleText += ' ' + task.linkedFiles.map(f => `[[${f}]]`).join(' ');
    }
    if (task.tags && task.tags.length > 0) {
      titleText += ' ' + task.tags.map(t => `#${t}`).join(' ');
    }

    let markdown = `- ${checkbox} ${titleText}\n`;

    // Add metadata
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

  /**
   * Get a specific task by ID
   */
  async getTask(taskId: string): Promise<Task | null> {
    const tasks = await this.parseTasks();
    return tasks.find(t => t.id === taskId) || null;
  }

  /**
   * Create a new task
   */
  async createTask(input: CreateTaskInput, aiHelp?: string): Promise<Task> {
    const tasks = await this.parseTasks();
    
    const newTask: Task = {
      id: uuidv4(),
      title: input.title,
      completed: false,
      estimate: input.estimate,
      deadline: input.deadline,
      priority: input.priority,
      tags: input.tags,
      linkedFiles: input.linkedFiles,
      aiHelp,
      created: new Date().toISOString(),
    };

    tasks.push(newTask);
    await this.writeTasks(tasks);
    
    return newTask;
  }

  /**
   * Update an existing task
   */
  async updateTask(taskId: string, input: UpdateTaskInput): Promise<Task | null> {
    const tasks = await this.parseTasks();
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex === -1) {
      return null;
    }

    const updatedTask = {
      ...tasks[taskIndex],
      ...input,
    };

    // Set completed timestamp if marking as completed
    if (input.completed && !tasks[taskIndex].completed) {
      updatedTask.completedAt = new Date().toISOString();
    }

    tasks[taskIndex] = updatedTask;
    await this.writeTasks(tasks);
    
    return updatedTask;
  }

  /**
   * Delete a task
   */
  async deleteTask(taskId: string): Promise<boolean> {
    const tasks = await this.parseTasks();
    const filteredTasks = tasks.filter(t => t.id !== taskId);
    
    if (filteredTasks.length === tasks.length) {
      return false; // Task not found
    }

    await this.writeTasks(filteredTasks);
    return true;
  }

  /**
   * Read a linked file from the vault
   */
  async readLinkedFile(filePath: string): Promise<string | null> {
    try {
      const fullPath = path.join(this.vaultPath, filePath + '.md');
      const content = await fs.readFile(fullPath, 'utf-8');
      return content;
    } catch (error) {
      console.error(`Error reading file ${filePath}:`, error);
      return null;
    }
  }

  /**
   * Get preview of a linked file (first 10 lines)
   */
  async getFilePreview(filePath: string): Promise<string | null> {
    const content = await this.readLinkedFile(filePath);
    if (!content) return null;

    const lines = content.split('\n').slice(0, 10);
    return lines.join('\n') + (content.split('\n').length > 10 ? '\n...' : '');
  }
}
