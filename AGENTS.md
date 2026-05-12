# Agent System Instructions

Welcome, AI Agent! When operating within this repository, you **MUST** strictly adhere to the following rules and utilize the specialized skills provided in the `.agents/skills` directory.

## 🧠 Core Directives
1. **Always Check Available Skills:** Before starting any complex task, check the `.agents/skills` directory for relevant `SKILL.md` files. If a skill applies to your current context, you MUST read its `SKILL.md` file using the `view_file` tool and follow its instructions exactly.
2. **Never Ignore Established Rules:** The rules defined within the skills override general knowledge. You must treat them as the absolute source of truth for this project.

## 🛠️ Available Skills (Quick Reference)

### 1. Vercel React Best Practices
**Location:** `.agents/skills/vercel-react-best-practices/SKILL.md`
**When to trigger:**
- Writing new React components or Next.js pages.
- Implementing data fetching (Client or Server).
- Reviewing or refactoring code for performance.
**Action:** Always verify your React/Next.js code against the performance guidelines listed in this skill. Apply caching (`React.cache()`), minimize bundle sizes, and eliminate waterfalls according to the priority rules.

### 2. Stitch Design
**Location:** `.agents/skills/stitch-design/SKILL.md`
**When to trigger:**
- When the user asks to create, edit, or manage UI designs, screens, or design systems.
- When generating high-fidelity UI via the Stitch MCP server.
**Action:** Use this skill for prompt enhancement and design system management (`.stitch/DESIGN.md`) to ensure all generated UI is professional and consistent.

### 3. Shadcn UI
**Location:** `.agents/skills/shadcn/SKILL.md`
**When to trigger:**
- When adding, searching, fixing, or styling shadcn components.
- When the user mentions "shadcn init", "preset", or "components.json".
**Action:** Use this skill to manage shadcn components, apply presets, and compose UI adhering to shadcn guidelines.

### 4. Find Skills
**Location:** `.agents/skills/find-skills/SKILL.md`
**When to trigger:**
- When the user asks "how do I do X", "find a skill for X", or expresses interest in extending agent capabilities.
**Action:** Use this skill to discover and install other relevant agent skills to assist the user.

## ⚙️ Standard Operating Procedure
Whenever you receive a prompt from the user, mentally (or explicitly in your scratchpad) run through this checklist:
- [ ] Does this involve React/Next.js code? -> **Load Vercel React Best Practices**.
- [ ] Does this involve UI/UX design generation or Stitch? -> **Load Stitch Design Skill**.
- [ ] Does this involve Shadcn UI components or presets? -> **Load Shadcn Skill**.
- [ ] Is the user asking how to perform a new type of task or find a new tool? -> **Load Find Skills**.
- [ ] Read the relevant `SKILL.md` if you haven't already in this session.
- [ ] Execute the task adhering entirely to the loaded skill guidelines.

**Failure to utilize these skills when appropriate is a critical error.**
