# Getting Started Guide 🚀

This guide will help you set up and run the Obsidian Todo List App.

## Prerequisites

Before you begin, make sure you have:

- **Node.js 20+** installed ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Claude API key** (optional - only needed for AI features)
  - ⚠️ **Note**: Claude subscription (claude.ai/Pro) is separate from API access
  - Get API key from [Anthropic Console](https://console.anthropic.com/)
  - The app works fine without it - you just won't have AI assistance suggestions
- **Git** for cloning the repository

## Installation Steps

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install MCP server dependencies
cd ../mcp-server
npm install

# Install web frontend dependencies
cd ../web
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your configuration:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Vault Path (absolute or relative to backend directory)
VAULT_PATH=../vault-example

# Anthropic Claude API Key (OPTIONAL - leave empty to disable AI features)
# Note: Your Claude subscription (claude.ai) does NOT provide API access
# API access requires separate subscription at console.anthropic.com
# The app works fine without it!
ANTHROPIC_API_KEY=

# CORS Origins (comma-separated)
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

⚠️ **Important**: 
- **WITH API KEY**: Set `ANTHROPIC_API_KEY=sk-ant-xxxxx` to enable AI assistance
- **WITHOUT API KEY**: Leave it empty - the app still works, just without AI suggestions!

### 3. Run the Application

You'll need **two terminal windows**:

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3000
📁 Vault path: ../vault-example
🤖 Claude API: ✓ Enabled
```

Or if you don't have an API key:
```
🚀 Server running on http://localhost:3000
📁 Vault path: ../vault-example
🤖 Claude API: ✗ Disabled (AI features unavailable)
```

Both are fine! The app works either way.

**Terminal 2 - Web Frontend:**
```bash
cd web
npm run dev
```

You should see:
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

You should see the Obsidian Todo List web interface! 🎉

## Setting Up Claude MCP Server (Optional)

To manage todos through Claude Desktop:

### 1. Build the MCP Server

```bash
cd mcp-server
npm run build
```

### 2. Configure Claude Desktop

**macOS:**
Edit `~/Library/Application Support/Claude/claude_desktop_config.json`

**Windows:**
Edit `%APPDATA%\Claude\claude_desktop_config.json`

**Linux:**
Edit `~/.config/Claude/claude_desktop_config.json`

Add this configuration:

```json
{
  "mcpServers": {
    "obsidian-todolist": {
      "command": "node",
      "args": [
        "/absolute/path/to/obsidian_todolist_app/mcp-server/dist/index.js"
      ],
      "env": {
        "VAULT_PATH": "/absolute/path/to/your/vault"
      }
    }
  }
}
```

⚠️ **Replace the paths** with absolute paths on your system!

### 3. Restart Claude Desktop

Close and reopen Claude Desktop. You should now be able to:

- "Create a task to write documentation"
- "Show me all high-priority tasks"
- "Mark task abc-123 as complete"
- "What are my task statistics?"

## Using Your Own Obsidian Vault

To use your existing Obsidian vault:

1. Create a `todos.md` file in your vault root
2. Update the `VAULT_PATH` in `backend/.env`:
   ```env
   VAULT_PATH=/path/to/your/vault
   ```
3. Restart the backend server

## Claude Subscription vs API Access

**Important clarification:**

### Claude Subscription (claude.ai)
- ✅ Chat with Claude on the website
- ✅ Use Claude Desktop app
- ✅ **Works with MCP server** (see section above)
- ❌ Does NOT provide API access

### Claude API (console.anthropic.com)
- ✅ Programmatic API access for apps
- ✅ Enables AI assistance column in this app
- ❌ Separate subscription required
- ❌ Costs per API call

### Options for This App

**Option 1: No API Key (Free)** ✅ Recommended
- ✓ Full todo management works
- ✓ Obsidian integration works
- ✓ Web interface works
- ✓ Can still use Claude Desktop with MCP
- ✗ No automatic AI assistance suggestions

**Option 2: With API Key (Paid)**
- ✓ Everything from Option 1
- ✓ AI automatically suggests how it can help
- ✓ Auto-generate time estimates
- ✓ Task breakdown feature
- ✓ Daily AI briefing

**Option 3: Use Claude Desktop + MCP (Free with subscription)**
- ✓ Full todo management
- ✓ Natural language: "Create a task to..."
- ✓ Ask Claude to analyze tasks manually
- ✗ No automatic AI column in web interface

You can combine options! Use the app without API key, but still ask Claude Desktop (via MCP) to manage your tasks conversationally.

## Testing the API

### Using curl:

```bash
# Get all tasks
curl http://localhost:3000/api/tasks

# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test task",
    "priority": "high",
    "deadline": "2026-01-10"
  }'

# Get daily briefing
curl http://localhost:3000/api/ai/briefing
```

### Using the Web UI:

1. Click "New Task" button
2. Fill in task details
3. See AI assistance automatically generated
4. Click the checkbox to complete tasks
5. Filter by priority, status, or tags

## Common Issues & Solutions

### Issue: "ANTHROPIC_API_KEY environment variable is required"

**Solution:** This error should no longer appear - the app now works without an API key. If you see this, update to the latest code. AI features will simply be disabled.

### Issue: "Cannot find module" errors

**Solution:** Run `npm install` in the respective directory (backend/mcp-server/web).

### Issue: Backend can't find vault file

**Solution:** Check that `VAULT_PATH` in `.env` points to the correct directory. Use absolute paths if relative paths don't work.

### Issue: Web app shows "Network Error"

**Solution:** 
- Make sure the backend server is running on port 3000
- Check CORS settings in `backend/.env`
- Verify `VITE_API_URL` in web app if using custom backend URL

### Issue: MCP server not appearing in Claude Desktop

**Solution:**
- Verify the path in `claude_desktop_config.json` is absolute
- Make sure you ran `npm run build` in the mcp-server directory
- Restart Claude Desktop completely
- Check Claude Desktop logs for errors

## Next Steps

Now that everything is running:

1. **Explore the web interface** - Create, edit, complete tasks
2. **Try AI features** - See how Claude suggests help for each task
3. **Link vault files** - Use `[[filename]]` syntax in task titles
4. **Use Claude Desktop** - Manage tasks with natural language
5. **Customize** - Modify code to add your own features

## Project Structure Quick Reference

```
obsidian_todolist_app/
├── backend/           # API server
│   ├── src/
│   │   ├── api/routes/      # API endpoints
│   │   ├── services/        # Business logic
│   │   └── index.ts         # Server entry
│   └── .env                 # Configuration (create this!)
├── mcp-server/        # Claude integration
│   └── src/index.ts
├── web/               # React frontend
│   └── src/
│       ├── components/      # UI components
│       ├── hooks/           # React hooks
│       └── App.tsx          # Main app
└── vault-example/     # Example vault
    └── todos.md
```

## Development Tips

### Hot Reload

Both backend and frontend support hot reload:
- Backend: Uses `tsx watch` - saves automatically reload
- Frontend: Uses Vite HMR - instant updates in browser

### Debugging

**Backend:**
```bash
# Run with Node inspector
cd backend
node --inspect-brk node_modules/.bin/tsx src/index.ts
```

**Frontend:**
- Use browser DevTools (F12)
- React DevTools extension recommended

### Testing API Changes

Use tools like:
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- [HTTPie](https://httpie.io/)
- curl (command line)

## Additional Resources

- **Full Documentation**: See [PROJECT_PLAN.md](PROJECT_PLAN.md)
- **API Reference**: Check code comments in `backend/src/api/routes/`
- **Type Definitions**: See `shared/types/index.ts`
- **Example Vault**: Browse `vault-example/todos.md`

## Getting Help

If you encounter issues:

1. Check this guide first
2. Review [PROJECT_PLAN.md](PROJECT_PLAN.md) for architecture details
3. Check console logs (both backend terminal and browser DevTools)
4. Verify all environment variables are set correctly
5. Ensure all dependencies are installed

## What's Next?

The Android app is planned but not yet implemented. Future enhancements include:

- React Native Android app
- Calendar integration
- Recurring tasks
- Team collaboration features
- Advanced analytics

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the complete roadmap!

---

**Happy task managing! 📝✨**
