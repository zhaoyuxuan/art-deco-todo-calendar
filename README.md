# Todo Calendar App

A calendar-based todo management application built with Next.js 14, TypeScript, Prisma, and shadcn/ui.

## Features (MVP)

- ✅ Create, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Calendar view showing todos by due date
- ✅ Backlog for undated todos
- 🚧 Drag-and-drop to change due dates (coming soon)
- 🚧 Filter and search todos (coming soon)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI + Tailwind)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod
- **Date Utilities**: date-fns
- **Drag & Drop**: @dnd-kit
- **Icons**: lucide-react

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL installed and running locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

The project is configured to use a local PostgreSQL database. Update the `.env` file if your PostgreSQL credentials differ:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todo_calendar_dev?schema=public"
```

**Create the database and run migrations:**

```bash
# Create the database (if not exists)
createdb todo_calendar_dev

# Run Prisma migrations
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### 4. (Optional) Seed Test Data

You can use Prisma Studio to manually add test data:

```bash
npx prisma studio
```

## Project Structure

```
app/
├── (dashboard)/           # Route group for main app
│   ├── layout.tsx        # Dashboard layout with header
│   ├── page.tsx          # Main calendar view
│   └── backlog/
│       └── page.tsx      # Backlog view (undated todos)
├── actions/
│   └── todos.ts          # Server Actions (CRUD operations)
└── layout.tsx            # Root layout

components/
├── ui/                   # shadcn/ui components
├── calendar/             # Calendar-specific components
├── todos/                # Todo-specific components
└── shared/               # Shared/reusable components

lib/
├── db.ts                 # Prisma client singleton
├── utils.ts              # Utility functions
└── validations.ts        # Zod schemas

prisma/
├── schema.prisma         # Database schema
└── migrations/           # Database migrations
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
