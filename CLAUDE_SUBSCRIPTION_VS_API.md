# Claude Subscription vs API - Quick Guide

## TL;DR

✅ **You can use this app WITHOUT a Claude API key!**

Your Claude subscription (claude.ai) gives you:
- ✓ Claude Desktop with MCP server integration
- ✓ Manual task management through conversation
- ✗ Does NOT provide API access for automatic AI features

## Three Ways to Use This App

### 1. Without API Key (FREE with your subscription) ⭐ Recommended

**What works:**
- ✅ Full task management (create, edit, delete, complete)
- ✅ Obsidian integration
- ✅ Web interface
- ✅ Deadlines, priorities, tags
- ✅ File links and previews

**What doesn't work:**
- ❌ Automatic "AI Assist" column in tasks
- ❌ Auto-generated time estimates
- ❌ Daily AI briefing

**Setup:**
```bash
# In backend/.env
ANTHROPIC_API_KEY=
# Leave it empty!
```

---

### 2. With Claude Desktop + MCP (FREE with your subscription) 🎯 Best Value

Same as Option 1, PLUS:
- ✅ Natural language task management
- ✅ "Create a task to write documentation"
- ✅ "Show me all high-priority tasks"
- ✅ Ask Claude to analyze tasks for you

**Setup:**
1. Use the app without API key (Option 1)
2. Build and configure MCP server (see GETTING_STARTED.md)
3. Ask Claude Desktop to manage your tasks

---

### 3. With API Key (PAID - separate subscription) 💰

Everything from Options 1 & 2, PLUS:
- ✅ Automatic AI assistance suggestions for every task
- ✅ AI auto-analyzes tasks when created
- ✅ Task breakdown feature
- ✅ Daily AI briefing

**Cost:** Pay-per-use API pricing from Anthropic

**Setup:**
1. Sign up for API access at console.anthropic.com
2. Get API key (separate from your subscription)
3. Add to backend/.env:
   ```env
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
   ```

---

## Comparison Table

| Feature | No API | With MCP | With API |
|---------|--------|----------|----------|
| Task management | ✅ | ✅ | ✅ |
| Web interface | ✅ | ✅ | ✅ |
| Obsidian integration | ✅ | ✅ | ✅ |
| Natural language with Claude | ❌ | ✅ | ✅ |
| Automatic AI assistance | ❌ | ❌ | ✅ |
| Auto time estimates | ❌ | ❌ | ✅ |
| Daily briefing | ❌ | ❌ | ✅ |
| **Cost** | Free | Free | Paid |
| **Requires** | Nothing | Claude Desktop | API subscription |

---

## Recommendations

**For most users:** Option 2 (MCP only)
- Use your existing Claude subscription
- Get natural language task management
- No additional cost
- Still get AI help when you ask for it

**If you want automatic AI features:** Option 3 (API)
- Best for high-volume task creation
- Automatic suggestions without asking
- More convenient but costs money

**If you just want todo management:** Option 1 (No AI)
- Simple, fast, free
- All core features work
- Add AI later if needed

---

## FAQ

**Q: I have Claude Pro, can I use the API?**
A: No, Claude Pro is separate. You need API access from console.anthropic.com

**Q: How much does the API cost?**
A: Check [Anthropic's pricing](https://www.anthropic.com/pricing). Typically cents per task.

**Q: Can I use Claude Desktop without the web app?**
A: Yes! The MCP server works standalone with Claude Desktop.

**Q: Will the app break without an API key?**
A: No! It gracefully disables AI features but everything else works.

**Q: Can I add the API key later?**
A: Yes! Just add it to .env and restart the backend.

---

## How to Get Started (Recommended Path)

1. **Start without API key** - Get the app running
2. **Test basic features** - Create, edit, complete tasks
3. **Set up MCP** - Connect to Claude Desktop
4. **Try natural language** - "Create tasks", "analyze my workload"
5. **Decide on API** - Only if you want automatic features

This way you get full functionality without spending money!
