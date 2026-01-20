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

## 📈 Development History

### ✅ Phase 1: MVP Features (Complete)
- [x] Next.js 16 with App Router and TypeScript
- [x] Prisma ORM with PostgreSQL
- [x] Server Actions for CRUD operations
- [x] Todo creation, completion, and deletion
- [x] Calendar view with month grid
- [x] List view for detailed todo display
- [x] View toggle (Calendar/List)
- [x] Backlog system for undated todos
- [x] Today indicator with visual highlighting

### ✅ Phase 2: Art Deco Design (Complete)
- [x] Custom Art Deco color palette (gold, ivory, navy)
- [x] Distinctive typography (Playfair Display + Cormorant Garamond)
- [x] Geometric patterns and ornamental elements
- [x] Golden accents and luxury styling
- [x] Smooth animations and transitions
- [x] Responsive layout optimization
- [x] OKLCH color space implementation

### ✅ Phase 3: Developer Experience (Complete)
- [x] Claude Code integration with frontend-design plugin
- [x] Custom `/quick-visual-check` command
- [x] Custom `/design-review` command
- [x] Playwright MCP server for testing
- [x] Comprehensive documentation
- [x] Git repository setup
- [x] Vercel deployment configuration

### 🚀 Future Enhancements
- [ ] Drag-and-drop todo rescheduling (dnd-kit already installed)
- [ ] Dark mode toggle with Art Deco dark theme
- [ ] Week view option
- [ ] Quick add from calendar cell
- [ ] Todo detail dialog with full description
- [ ] Tags/categories system
- [ ] Multi-user support with authentication
- [ ] Export to iCal format
- [ ] Keyboard shortcuts
- [ ] Search and filter functionality

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

4. **Set up Vercel Postgres**:
   - Go to your project dashboard on [vercel.com](https://vercel.com)
   - Navigate to Storage → Create Database → Select Postgres
   - Click "Connect" to link it to your project
   - The `DATABASE_URL` will be automatically added to environment variables

5. **Run Database Migration** (after connecting Postgres):
   ```bash
   vercel env pull
   npx prisma migrate deploy
   vercel --prod
   ```

### Alternative: Deploy from GitHub

1. Push your code to GitHub (already done!)
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your `art-deco-todo-calendar` repository
4. Vercel will auto-detect Next.js and configure build settings
5. Add Vercel Postgres storage as described above
6. Deploy!

## 💻 Available Commands

```bash
# Development
npm run dev          # Start development server (port 3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx prisma studio         # Open Prisma Studio GUI
npx prisma migrate dev    # Create and run migration (development)
npx prisma migrate deploy # Run migrations (production)
npx prisma generate       # Generate Prisma Client

# Testing (with Playwright MCP)
# Use Claude Code commands:
/qvc                      # Quick visual check
/design-review           # Comprehensive design audit

# Version Control
git add .
git commit -m "message"
git push
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
