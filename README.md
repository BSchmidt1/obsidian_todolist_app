# Obsidian Todo List App 📝✨

A comprehensive AI-powered todo list system with Obsidian integration, web interface, Android app, and Claude MCP server for intelligent task management.

![Project Architecture](https://img.shields.io/badge/Architecture-Multi--Platform-blue)
![Status](https://img.shields.io/badge/Status-Ready%20to%20Build-green)

## 🌟 Overview

This project provides a complete todo list management system that:
- Works seamlessly with Obsidian markdown files
- Provides a modern web interface for desktop users
- Includes an Android app for mobile task management
- Integrates with Claude for AI-powered task assistance
- Uses Model Context Protocol (MCP) for natural language task management

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn
- **Claude API key (OPTIONAL)** - [See explanation](CLAUDE_SUBSCRIPTION_VS_API.md)
  - ⚠️ Your Claude subscription ≠ API access
  - App works fine without it!
  - Only needed for automatic AI features

### Installation

\`\`\`bash
# Install backend dependencies
cd backend && npm install

# Install MCP server dependencies
cd ../mcp-server && npm install

# Install web dependencies
cd ../web && npm install
\`\`\`

### Configuration

Create `backend/.env`:
\`\`\`env
PORT=3000
VAULT_PATH=../vault-example
ANTHROPIC_API_KEY=        # Optional - leave empty to run without AI
ALLOWED_ORIGINS=http://localhost:5173
\`\`\`

**Note:** See [CLAUDE_SUBSCRIPTION_VS_API.md](CLAUDE_SUBSCRIPTION_VS_API.md) for API vs subscription details.

### Run

\`\`\`bash
# Terminal 1: Start backend
cd backend && npm run dev

# Terminal 2: Start web app
cd web && npm run dev
\`\`\`

Visit `http://localhost:5173` 🎉

## 📁 Project Structure

```
obsidian_todolist_app/
├── backend/              # Express API server
├── mcp-server/          # Claude MCP integration
├── web/                 # React web app
├── android/             # React Native app (planned)
├── shared/              # Shared TypeScript types
├── vault-example/       # Example Obsidian vault
└── PROJECT_PLAN.md      # Detailed documentation
```

## ✨ Key Features

### Core Features
- ✅ Obsidian-compatible markdown format
- ✅ Wikilink support for vault files
- ✅ File preview on hover
- ✅ Complete/incomplete task toggling
- ✅ Time estimates and deadlines
- ✅ Priority levels (high/medium/low)
- ✅ Tag-based organization
- ✅ Search and filtering

### AI-Powered Features
- 🤖 **AI Help Column**: Claude suggests how AI can assist with each task
- 🤖 **Smart Analysis**: Auto-generate estimates, priorities, and deadlines
- 🤖 **Task Breakdown**: Split complex tasks into subtasks
- 🤖 **Daily Briefing**: AI-generated task summary
- 🤖 **Natural Language**: Manage tasks through Claude Desktop

### Platforms
- 🌐 **Web App**: Modern React interface with Tailwind CSS
- 📱 **Android App**: React Native with offline support (planned)
- 🤖 **Claude MCP**: Manage todos through Claude Desktop
- 📝 **Obsidian**: Direct markdown file compatibility

## 📝 Todo Format

Tasks use Obsidian-compatible markdown:

\`\`\`markdown
- [ ] Task title [[linked-file]] #tag
  - **estimate:** 2h
  - **deadline:** 2026-01-15
  - **priority:** high
  - **ai-help:** Claude can help with...
  - **id:** task-001
\`\`\`

## 🔧 API Endpoints

- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/files/:path` - Get file content
- `GET /api/ai/briefing` - Daily AI briefing

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for full API documentation.

## 🤖 Claude MCP Server

Manage todos through Claude Desktop:

\`\`\`json
{
  "mcpServers": {
    "obsidian-todolist": {
      "command": "node",
      "args": ["/path/to/mcp-server/dist/index.js"],
      "env": {
        "VAULT_PATH": "/path/to/vault"
      }
    }
  }
}
\`\`\`

Then ask Claude:
- "Create a task to write documentation"
- "Show me all high-priority tasks"
- "Mark task abc-123 as complete"

## 📊 Technology Stack

- **Backend**: Node.js, Express, Claude API
- **Web**: React, TypeScript, Vite, Tailwind CSS
- **Mobile**: React Native (planned)
- **MCP**: @modelcontextprotocol/sdk
- **AI**: Claude Sonnet 4.5

## 🛣️ Development Status

- ✅ Backend API server
- ✅ Obsidian parser
- ✅ Claude API integration
- ✅ MCP server
- 🚧 Web frontend (in progress)
- 📅 Android app (planned)

## 📚 Documentation

- [PROJECT_PLAN.md](PROJECT_PLAN.md) - Comprehensive project documentation
- [vault-example/todos.md](vault-example/todos.md) - Example todo file
- API documentation in code comments

## 🤝 Contributing

Contributions welcome! Please see [PROJECT_PLAN.md](PROJECT_PLAN.md) for architecture details.

## 📄 License

MIT License

---

**Built with ❤️ using Claude, React, and TypeScript**