# Obsidian Todo List App - Project Plan

## Project Overview
A comprehensive todo list system with Obsidian integration, web interface, Android app, and AI-powered assistance.

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Obsidian Vault                       │
│              (todos.md + linked files)                  │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ File System / Sync
                     │
┌────────────────────▼────────────────────────────────────┐
│                  Backend API Server                     │
│         (Node.js/Express + Claude API)                  │
│  - Parse/Update Obsidian files                          │
│  - AI assistance suggestions                            │
│  - File preview generation                              │
│  - Authentication & sync                                │
└──────────────┬───────────────────┬──────────────────────┘
               │                   │
               │                   │
    ┌──────────▼────────┐   ┌─────▼──────────────┐
    │  Web Frontend     │   │  Android App       │
    │  (React/Vite)     │   │  (React Native)    │
    └───────────────────┘   └────────────────────┘

┌──────────────────────────────────────────────────────────┐
│           Claude MCP Server                              │
│     (For Claude Desktop/API integration)                 │
│  - Add/Remove/Update todos                               │
│  - Search and filter                                     │
│  - Batch operations                                      │
└──────────────────────────────────────────────────────────┘
```

## Todo Format Specification

### Obsidian Markdown Format
```markdown
# Todo List

## Active Tasks

- [ ] Task title [[linked-file]] #tag1 #tag2
  - **estimate:** 2h
  - **deadline:** 2026-01-15
  - **priority:** high
  - **ai-help:** Claude can help draft the initial outline and suggest structure
  - **created:** 2026-01-03
  - **id:** task-001
  
- [ ] Another task with [[project/notes]]
  - **estimate:** 30m
  - **deadline:** 2026-01-10
  - **priority:** medium
  - **ai-help:** AI can review code and suggest optimizations
  - **id:** task-002

## Completed ✓

- [x] Completed task [[reference]]
  - **estimate:** 1h
  - **deadline:** 2026-01-02
  - **completed:** 2026-01-02 14:30
  - **id:** task-000
```

## Core Features

### 1. Task Management
- ✅ Create, read, update, delete todos
- ✅ Mark tasks as complete/incomplete
- ✅ Time estimates (displayed as badges)
- ✅ Deadlines with visual indicators
- ✅ Priority levels (high/medium/low)
- ✅ Tags for categorization
- ✅ Unique task IDs for tracking

### 2. Obsidian Integration
- ✅ Full compatibility with Obsidian markdown syntax
- ✅ Wikilink support `[[file]]` for vault files
- ✅ File preview on hover
- ✅ Bidirectional linking
- ✅ Tag support
- ✅ Works with existing Obsidian vaults

### 3. AI-Powered Features
- ✅ **AI Assistance Column**: Claude analyzes each task and suggests how AI can help
  - Code generation
  - Research & summarization
  - Draft creation
  - Review & feedback
  - Brainstorming
  - Error debugging
- ✅ **Smart Scheduling**: AI suggests optimal task ordering based on deadlines and dependencies
- ✅ **Automatic Time Estimates**: AI predicts task duration based on description
- ✅ **Task Breakdown**: AI can split complex tasks into subtasks
- ✅ **Context Extraction**: AI reads linked files to understand task context

### 4. Web Application Features
- ✅ Modern, responsive UI
- ✅ Drag-and-drop task reordering
- ✅ Kanban board view
- ✅ List view
- ✅ Calendar view
- ✅ Search and filter
- ✅ File preview modal with syntax highlighting
- ✅ Real-time sync
- ✅ Dark/light mode
- ✅ Keyboard shortcuts

### 5. Android Application Features
- ✅ Native Android app (React Native)
- ✅ Offline mode with sync
- ✅ Push notifications for deadlines
- ✅ Widget for home screen
- ✅ Quick add from share menu
- ✅ Voice input
- ✅ Fingerprint/biometric lock

### 6. Claude MCP Server
- ✅ Add/remove/update tasks via natural language
- ✅ Batch operations
- ✅ Smart search
- ✅ Task analysis and suggestions
- ✅ Integration with Claude Desktop

## Additional Suggested Features

### Advanced Features
1. **Recurring Tasks**: Support for daily/weekly/monthly recurring todos
2. **Subtasks**: Nested checklist items with progress tracking
3. **Dependencies**: Link tasks that block other tasks
4. **Time Tracking**: Actual time spent vs. estimate
5. **Pomodoro Timer**: Built-in focus timer
6. **Task Templates**: Reusable task structures
7. **Team Collaboration**: Share todos with team members
8. **Version History**: Track changes to tasks over time
9. **Analytics Dashboard**: Productivity insights and charts
10. **Email Integration**: Create tasks from email
11. **Calendar Integration**: Sync with Google Calendar, Outlook
12. **Attachments**: Link images, PDFs, other files
13. **Comments**: Add notes and discussion to tasks
14. **Custom Fields**: User-defined metadata
15. **Bulk Actions**: Select multiple tasks for batch operations

### AI-Enhanced Features
1. **Daily Briefing**: AI-generated summary of tasks for the day
2. **Smart Reminders**: AI determines optimal reminder times
3. **Priority Suggestions**: AI recommends task priority based on content
4. **Deadline Prediction**: AI suggests realistic deadlines
5. **Productivity Insights**: AI analyzes patterns and suggests improvements
6. **Natural Language Input**: "Schedule meeting with John next Tuesday at 2pm"
7. **Auto-Categorization**: AI automatically tags and categorizes tasks
8. **Risk Detection**: AI flags tasks at risk of missing deadlines

### Integration Features
1. **GitHub Integration**: Link tasks to issues and PRs
2. **Slack/Discord**: Task notifications and updates
3. **Obsidian Plugins**: Dataview queries, templater support
4. **Import/Export**: Support for Todoist, Trello, Asana formats
5. **API Webhooks**: Trigger external actions on task events

## Technology Stack

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **AI**: Claude API (Anthropic)
- **File Parsing**: markdown-it, unified
- **Authentication**: JWT tokens
- **Database**: SQLite (for metadata) + File system (for Obsidian files)

### Web Frontend
- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **UI Library**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Markdown**: react-markdown
- **Icons**: Lucide React

### Android App
- **Framework**: React Native with TypeScript
- **Navigation**: React Navigation
- **Storage**: AsyncStorage + SQLite
- **UI**: React Native Paper

### MCP Server
- **SDK**: @modelcontextprotocol/sdk
- **Runtime**: Node.js
- **Tools**: File operations, task management, AI queries

## Development Phases

### Phase 1: Core Backend (Days 1-3)
- Set up Express server
- Implement Obsidian file parser
- Create CRUD API endpoints
- Integrate Claude API for AI suggestions

### Phase 2: MCP Server (Days 3-4)
- Build MCP server with task management tools
- Implement natural language task creation
- Add search and filter capabilities

### Phase 3: Web Frontend (Days 5-8)
- Create React app with routing
- Build task list and detail views
- Implement file linking and preview
- Add AI assistance display

### Phase 4: Android App (Days 9-12)
- Set up React Native project
- Implement core task management
- Add offline sync
- Build notifications and widgets

### Phase 5: Testing & Polish (Days 13-14)
- End-to-end testing
- Performance optimization
- Documentation
- Deployment setup

## File Structure

```
obsidian_todolist_app/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── routes/
│   │   │   │   ├── tasks.ts
│   │   │   │   ├── files.ts
│   │   │   │   └── ai.ts
│   │   │   └── middleware/
│   │   ├── services/
│   │   │   ├── obsidianParser.ts
│   │   │   ├── claudeService.ts
│   │   │   └── fileService.ts
│   │   ├── models/
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── mcp-server/
│   ├── src/
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── web/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── android/
│   ├── src/
│   ├── android/
│   ├── ios/
│   └── package.json
├── shared/
│   └── types/
│       └── index.ts
├── vault-example/
│   └── todos.md
└── README.md
```

## Security Considerations
- API authentication with JWT
- Rate limiting on API endpoints
- Input sanitization for markdown parsing
- Secure file access (only within vault)
- HTTPS/TLS for all communications
- API key encryption for Claude

## Deployment
- **Backend**: Docker container on cloud provider (AWS/GCP/DigitalOcean)
- **Web**: Vercel or Netlify
- **Android**: Google Play Store
- **MCP Server**: Local installation via npm

## Next Steps
1. Set up project structure
2. Implement backend API
3. Build MCP server
4. Create web frontend
5. Develop Android app
6. Test and deploy
