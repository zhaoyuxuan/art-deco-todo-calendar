# Tâche Élégante - Art Deco Todo Calendar

<div align="center">

**A luxurious Art Deco-inspired todo calendar application**

*Built with Next.js 16, Prisma, and elevated by distinctive 1920s design*

[Live Demo](https://todo-calendar-app-seven.vercel.app) · [Report Bug](https://github.com/zhaoyuxuan/art-deco-todo-calendar/issues) · [Request Feature](https://github.com/zhaoyuxuan/art-deco-todo-calendar/issues)

</div>

---

## ✨ Features

- ✅ **Monthly Calendar View** - Elegant grid displaying todos on their due dates
- ✅ **List View** - Alternative view with detailed todo information
- ✅ **Todo Management** - Create, complete, and delete todos seamlessly
- ✅ **Backlog System** - Undated todos organized separately
- ✅ **Art Deco Design** - Luxurious golden accents, geometric patterns, and sophisticated typography
- ✅ **Responsive Layout** - Beautiful on all screen sizes
- ✅ **Today Highlighting** - Current date marked with golden ring and corner decoration
- ✅ **Smooth Animations** - Elegant transitions and micro-interactions

## 🎨 Design Philosophy

This project embodies the **Art Deco aesthetic** of the 1920s-30s golden age:

- **Geometric Patterns**: Diagonal crosshatch backgrounds, diamond ornaments (◆), symmetrical layouts
- **Luxurious Color Palette**: Rich gold (`oklch(0.65 0.15 85)`), ivory cream, deep navy
- **Distinctive Typography**: Playfair Display for headings, Cormorant Garamond for body text
- **Golden Ratios**: Intentional spacing and proportions throughout
- **Ornamental Details**: Decorative borders, sunburst patterns, and elegant dividers

Created using the [frontend-design plugin](https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design) to ensure production-grade, distinctive design.

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.3 (App Router with Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with OKLCH color space
- **UI Components**: Radix UI + Custom Art Deco styling
- **Database**: PostgreSQL (via Prisma)
- **ORM**: Prisma 5.22.0
- **Validation**: Zod 4.3.5
- **Date Utilities**: date-fns 4.1.0
- **Icons**: lucide-react
- **Testing**: Playwright 1.57.0 (via MCP)
- **Deployment**: Vercel
- **AI-Assisted Development**: Claude Code with frontend-design plugin

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or Vercel Postgres)
- (Optional) [Claude Code](https://claude.ai/code) with frontend-design plugin

### 1. Clone and Install

```bash
git clone https://github.com/zhaoyuxuan/art-deco-todo-calendar.git
cd art-deco-todo-calendar
npm install
```

### 2. Set Up Database

**Option A: Local PostgreSQL**

```bash
# Create .env file
echo 'DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todo_calendar?schema=public"' > .env

# Create database
createdb todo_calendar

# Run migrations
npx prisma migrate deploy
npx prisma generate
```

**Option B: Vercel Postgres** (Recommended for deployment)

1. Create a Vercel Postgres database at [vercel.com/storage](https://vercel.com/storage)
2. Copy the `DATABASE_URL` to your `.env` file
3. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your Art Deco masterpiece.

### 4. (Optional) Add Test Data

Use Prisma Studio to add sample todos:

```bash
npx prisma studio
```

## 🎨 Claude Code Configuration

This project includes Claude Code configuration for maintaining the Art Deco design system:

### Files

- `.claude/settings.local.json` - Enables the `frontend-design` plugin
- `.mcp.json` - Configures Playwright MCP server for testing
- `.claude/README.md` - Documentation for Claude Code setup

### Usage with Claude Code

When working on this project with Claude Code, the frontend-design plugin automatically provides:
- Art Deco design guidance
- Geometric pattern suggestions
- Golden ratio layouts
- Typography recommendations
- Animation and micro-interaction patterns

### Custom Commands & Agents

This project includes custom Claude Code commands for streamlined development:

- **`/quick-visual-check`** (or `/qvc`) - Fast UI verification with screenshots and console checks
- **`/design-review`** - Comprehensive design audit before deployment
- **`design-review-agent`** - Automated testing agent for thorough validation

See [.claude/README.md](.claude/README.md) for detailed documentation.

## 📁 Project Structure

```
art-deco-todo-calendar/
├── app/
│   ├── (dashboard)/              # Route group for main app
│   │   ├── layout.tsx           # Art Deco header with ornamental elements
│   │   ├── page.tsx             # Calendar/List view toggle
│   │   └── backlog/
│   │       └── page.tsx         # Backlog for undated todos
│   ├── actions/
│   │   └── todos.ts             # Server Actions (CRUD operations)
│   ├── layout.tsx               # Root layout with Art Deco fonts
│   └── globals.css              # Art Deco design tokens & animations
│
├── components/
│   ├── calendar/
│   │   ├── calendar-view.tsx    # Main calendar container
│   │   ├── calendar-grid.tsx    # Month grid with geometric styling
│   │   ├── calendar-day.tsx     # Individual day cell with golden accents
│   │   ├── month-navigation.tsx # Art Deco navigation controls
│   │   ├── todo-card.tsx        # Compact todo display with golden border
│   │   └── view-toggle.tsx      # List/Calendar toggle buttons
│   ├── todos/
│   │   ├── todo-form.tsx        # Create/Edit todo dialog
│   │   ├── todo-item.tsx        # Detailed todo list item
│   │   └── todo-list.tsx        # List view component
│   └── ui/                      # Radix UI components (styled)
│
├── lib/
│   ├── calendar-utils.ts        # Date calculations & grouping
│   ├── db.ts                    # Prisma client singleton
│   ├── utils.ts                 # Utility functions (cn, etc.)
│   └── validations.ts           # Zod schemas for forms
│
├── prisma/
│   ├── schema.prisma            # Database schema (PostgreSQL)
│   └── migrations/              # Database migrations
│
├── .claude/
│   ├── settings.local.json      # Claude Code plugin config
│   └── README.md                # Claude Code documentation
│
└── .mcp.json                    # MCP server configuration
```

## Development Roadmap

### ✅ Phase 1.1 - Project Setup (Complete)
- [x] Next.js 14 with TypeScript and Tailwind
- [x] Prisma with PostgreSQL
- [x] shadcn/ui setup
- [x] Folder structure
- [x] Server Actions for CRUD

### 🚧 Phase 1.2 - Basic Todo List (Next)
- [ ] Todo form component
- [ ] Todo list rendering
- [ ] Mark complete/incomplete
- [ ] Delete functionality

### 📋 Phase 1.3 - Calendar Integration
- [ ] Month view calendar grid
- [ ] Show todos on calendar
- [ ] Click date to create todo
- [ ] Backlog sidebar

### 📋 Phase 1.4 - Drag & Drop
- [ ] Drag todos between dates
- [ ] Drag from backlog to calendar
- [ ] Optimistic updates

### 📋 Phase 2 - Enhancements
- [ ] Filters (show/hide completed)
- [ ] Search functionality
- [ ] Tags/categories
- [ ] Week view
- [ ] Keyboard shortcuts

## Available Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx prisma studio           # Open Prisma Studio GUI
npx prisma migrate dev      # Create and run migration
npx prisma generate         # Generate Prisma Client
npx prisma db push          # Push schema changes (dev only)
```

## Next Steps

**To continue development:**

1. Implement the TodoForm component with create/edit functionality
2. Build the CalendarGrid component for month view
3. Add interactivity with optimistic updates
4. Implement drag-and-drop functionality

**Example prompt for next step:**
```
Build the TodoForm component in components/todos/todo-form.tsx that:
- Has inputs for title, description, and due date
- Uses shadcn/ui form components
- Calls the createTodo Server Action
- Shows in a Dialog when triggered
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
