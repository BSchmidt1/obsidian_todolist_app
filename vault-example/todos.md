# My Todo List

Welcome to your AI-powered todo list! This file is compatible with Obsidian and can be managed through the web app, Android app, or directly with Claude.

## Active Tasks

- [ ] Set up the backend API server [[backend/setup-guide]]
  - **estimate:** 3h
  - **deadline:** 2026-01-10
  - **priority:** high
  - **ai-help:** AI can help generate boilerplate code for Express.js routes, middleware setup, and suggest best practices for API structure. Claude can also help debug CORS issues and set up proper error handling.
  - **created:** 2026-01-03
  - **id:** task-001
  - **tags:** #development #backend

- [ ] Design the UI mockups for web app [[design/ui-wireframes]]
  - **estimate:** 2h
  - **deadline:** 2026-01-08
  - **priority:** medium
  - **ai-help:** AI can suggest modern UI frameworks (shadcn/ui, Material-UI), generate component structure, and provide CSS styling suggestions. Can also analyze user experience best practices for todo apps.
  - **created:** 2026-01-03
  - **id:** task-002
  - **tags:** #design #frontend

- [ ] Write project documentation [[docs/readme]]
  - **estimate:** 1h
  - **deadline:** 2026-01-15
  - **priority:** low
  - **ai-help:** AI can draft comprehensive documentation sections, generate API endpoint descriptions, create usage examples, and ensure consistent formatting throughout the documentation.
  - **created:** 2026-01-03
  - **id:** task-003
  - **tags:** #documentation

- [ ] Research React Native best practices [[research/react-native]]
  - **estimate:** 2h
  - **deadline:** 2026-01-12
  - **priority:** medium
  - **ai-help:** AI can summarize the latest React Native patterns, suggest optimal state management solutions, provide performance optimization tips, and compile a list of essential libraries.
  - **created:** 2026-01-03
  - **id:** task-004
  - **tags:** #research #mobile

## Completed ✓

- [x] Create project plan [[PROJECT_PLAN]]
  - **estimate:** 1h
  - **deadline:** 2026-01-03
  - **priority:** high
  - **ai-help:** AI helped structure the comprehensive project plan, suggest features, and outline the technical architecture.
  - **created:** 2026-01-03
  - **completed:** 2026-01-03 15:30
  - **id:** task-000
  - **tags:** #planning

---

## Tips for Using This System

### Wikilink Syntax
- Link to other files: `[[filename]]` or `[[path/to/file]]`
- Link with custom text: `[[filename|display text]]`

### Task Format
Each task should have:
- `[ ]` or `[x]` checkbox
- Task title on the same line
- Metadata indented below with `**key:** value` format

### Supported Metadata
- **estimate**: Time estimate (e.g., "30m", "2h", "1d")
- **deadline**: Due date (YYYY-MM-DD format)
- **priority**: low, medium, or high
- **ai-help**: AI-generated assistance suggestion (auto-filled)
- **created**: Creation timestamp
- **completed**: Completion timestamp (auto-filled)
- **id**: Unique identifier (auto-generated)
- **tags**: Hashtags for categorization

### AI Features
- AI automatically analyzes each task and suggests how it can help
- Ask Claude to update tasks using natural language
- AI can estimate task duration based on description
- Smart scheduling suggestions based on deadlines

### Tips
1. Keep task titles concise and action-oriented
2. Use tags liberally for better organization
3. Link to relevant files in your vault for context
4. Set realistic deadlines and estimates
5. Review the AI assistance suggestions regularly
