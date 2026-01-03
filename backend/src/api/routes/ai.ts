import express, { Request, Response } from 'express';
import { ClaudeService } from '../../services/claudeService';
import { ObsidianParser } from '../../services/obsidianParser';

const router = express.Router();

const vaultPath = process.env.VAULT_PATH || './vault-example';
const parser = new ObsidianParser(vaultPath);
const claudeService = new ClaudeService();

/**
 * GET /api/ai/briefing - Get daily briefing
 */
router.get('/briefing', async (req: Request, res: Response) => {
  try {
    const tasks = await parser.parseTasks();
    const briefing = await claudeService.generateDailyBriefing(tasks);

    res.json({
      success: true,
      data: {
        briefing,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error generating briefing:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate briefing',
    });
  }
});

/**
 * POST /api/ai/breakdown - Break down a task into subtasks
 */
router.post('/breakdown', async (req: Request, res: Response) => {
  try {
    const { title, notes, tags } = req.body;
    
    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Task title is required',
      });
    }

    const subtasks = await claudeService.breakdownTask({ title, notes, tags });

    res.json({
      success: true,
      data: {
        subtasks,
      },
    });
  } catch (error) {
    console.error('Error breaking down task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to break down task',
    });
  }
});

/**
 * POST /api/ai/analyze - Analyze a task
 */
router.post('/analyze', async (req: Request, res: Response) => {
  try {
    const { title, notes, tags } = req.body;
    
    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Task title is required',
      });
    }

    const analysis = await claudeService.analyzeTask({ title, notes, tags });

    res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error('Error analyzing task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze task',
    });
  }
});

export default router;
