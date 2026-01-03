import express, { Request, Response } from 'express';
import { ObsidianParser } from '../../services/obsidianParser';

const router = express.Router();

const vaultPath = process.env.VAULT_PATH || './vault-example';
const parser = new ObsidianParser(vaultPath);

/**
 * GET /api/files/:path - Get file content
 */
router.get('/:path(*)', async (req: Request, res: Response) => {
  try {
    const filePath = req.params.path;
    const content = await parser.readLinkedFile(filePath);
    
    if (!content) {
      return res.status(404).json({
        success: false,
        error: 'File not found',
      });
    }

    res.json({
      success: true,
      data: {
        path: filePath,
        content,
      },
    });
  } catch (error) {
    console.error('Error reading file:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to read file',
    });
  }
});

/**
 * GET /api/files/:path/preview - Get file preview
 */
router.get('/:path(*)/preview', async (req: Request, res: Response) => {
  try {
    const filePath = req.params.path.replace('/preview', '');
    const preview = await parser.getFilePreview(filePath);
    
    if (!preview) {
      return res.status(404).json({
        success: false,
        error: 'File not found',
      });
    }

    res.json({
      success: true,
      data: {
        path: filePath,
        preview,
      },
    });
  } catch (error) {
    console.error('Error getting file preview:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get file preview',
    });
  }
});

export default router;
