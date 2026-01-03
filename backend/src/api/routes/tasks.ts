import express, { Request, Response } from 'express';
import { ObsidianParser } from '../../services/obsidianParser';
import { ClaudeService } from '../../services/claudeService';
import type { CreateTaskInput, UpdateTaskInput, APIResponse, Task } from '../../../../shared/types';

const router = express.Router();

// Initialize services (vault path should come from env)
const vaultPath = process.env.VAULT_PATH || './vault-example';
const parser = new ObsidianParser(vaultPath);
const claudeService = new ClaudeService();

/**
 * GET /api/tasks - Get all tasks
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const tasks = await parser.parseTasks();
    
    // Apply filters if provided
    const { completed, priority, tags, search } = req.query;
    
    let filteredTasks = tasks;
    
    if (completed !== undefined) {
      const isCompleted = completed === 'true';
      filteredTasks = filteredTasks.filter(t => t.completed === isCompleted);
    }
    
    if (priority) {
      filteredTasks = filteredTasks.filter(t => t.priority === priority);
    }
    
    if (tags) {
      const tagList = (tags as string).split(',');
      filteredTasks = filteredTasks.filter(t => 
        t.tags?.some(tag => tagList.includes(tag))
      );
    }
    
    if (search) {
      const searchLower = (search as string).toLowerCase();
      filteredTasks = filteredTasks.filter(t => 
        t.title.toLowerCase().includes(searchLower) ||
        t.aiHelp?.toLowerCase().includes(searchLower)
      );
    }

    const response: APIResponse<Task[]> = {
      success: true,
      data: filteredTasks,
    };
    
    res.json(response);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tasks',
    });
  }
});

/**
 * GET /api/tasks/:id - Get a specific task
 */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const task = await parser.getTask(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    const response: APIResponse<Task> = {
      success: true,
      data: task,
    };
    
    res.json(response);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch task',
    });
  }
});

/**
 * POST /api/tasks - Create a new task
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const input: CreateTaskInput = req.body;
    
    if (!input.title) {
      return res.status(400).json({
        success: false,
        error: 'Task title is required',
      });
    }

    // Generate AI assistance suggestion
    const aiHelp = await claudeService.generateAIAssistance(input);
    
    // Auto-fill missing fields if requested
    if (req.query.analyze === 'true') {
      const analysis = await claudeService.analyzeTask(input);
      if (!input.estimate && analysis.estimatedTime) {
        input.estimate = analysis.estimatedTime;
      }
      if (!input.priority && analysis.suggestedPriority) {
        input.priority = analysis.suggestedPriority;
      }
      if (!input.deadline && analysis.suggestedDeadline) {
        input.deadline = analysis.suggestedDeadline;
      }
    }

    const task = await parser.createTask(input, aiHelp);

    const response: APIResponse<Task> = {
      success: true,
      data: task,
      message: 'Task created successfully',
    };
    
    res.status(201).json(response);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create task',
    });
  }
});

/**
 * PATCH /api/tasks/:id - Update a task
 */
router.patch('/:id', async (req: Request, res: Response) => {
  try {
    const input: UpdateTaskInput = req.body;
    const task = await parser.updateTask(req.params.id, input);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    const response: APIResponse<Task> = {
      success: true,
      data: task,
      message: 'Task updated successfully',
    };
    
    res.json(response);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update task',
    });
  }
});

/**
 * DELETE /api/tasks/:id - Delete a task
 */
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const success = await parser.deleteTask(req.params.id);
    
    if (!success) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete task',
    });
  }
});

/**
 * POST /api/tasks/:id/complete - Mark task as complete
 */
router.post('/:id/complete', async (req: Request, res: Response) => {
  try {
    const task = await parser.updateTask(req.params.id, { completed: true });
    
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    res.json({
      success: true,
      data: task,
      message: 'Task marked as complete',
    });
  } catch (error) {
    console.error('Error completing task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to complete task',
    });
  }
});

/**
 * GET /api/tasks/stats - Get task statistics
 */
router.get('/stats/summary', async (req: Request, res: Response) => {
  try {
    const tasks = await parser.parseTasks();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    const stats = {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length,
      overdue: tasks.filter(t => 
        !t.completed && t.deadline && new Date(t.deadline) < today
      ).length,
      dueToday: tasks.filter(t => 
        !t.completed && t.deadline && 
        new Date(t.deadline).toDateString() === today.toDateString()
      ).length,
      dueThisWeek: tasks.filter(t => 
        !t.completed && t.deadline && 
        new Date(t.deadline) <= weekFromNow
      ).length,
    };

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get statistics',
    });
  }
});

export default router;
