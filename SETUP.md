# Setup Instructions

Follow these steps to get your Todo Calendar app running locally.

## Step 1: Verify PostgreSQL Installation

Check if PostgreSQL is installed:

```bash
psql --version
```

If not installed, install PostgreSQL:
- **macOS**: `brew install postgresql@15`
- **Ubuntu**: `sudo apt-get install postgresql`
- **Windows**: Download from https://www.postgresql.org/download/

## Step 2: Start PostgreSQL

**macOS (Homebrew):**
```bash
brew services start postgresql@15
```

**Linux:**
```bash
sudo service postgresql start
```

**Windows:**
PostgreSQL should start automatically. Check Services panel if needed.

## Step 3: Create Database

```bash
# Connect to PostgreSQL
psql postgres

# Inside psql, create the database:
CREATE DATABASE todo_calendar_dev;

# Exit psql
\q
```

Alternatively, use this one-liner:
```bash
createdb todo_calendar_dev
```

## Step 4: Configure Environment Variables

The `.env` file has been created with default PostgreSQL credentials:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todo_calendar_dev?schema=public"
```

**If your PostgreSQL has different credentials**, update the `.env` file:
```
DATABASE_URL="postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/todo_calendar_dev?schema=public"
```

## Step 5: Run Prisma Migrations

This will create the database tables:

```bash
npx prisma migrate dev --name init
```

You should see output confirming the migration was successful.

## Step 6: Generate Prisma Client

```bash
npx prisma generate
```

This generates the TypeScript types for your database models.

## Step 7: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Troubleshooting

### Error: "Connection refused" or "Cannot connect to database"

**Solution 1**: PostgreSQL is not running
```bash
# macOS
brew services start postgresql@15

# Linux
sudo service postgresql start
```

**Solution 2**: Wrong credentials
- Check your PostgreSQL username and password
- Update the `DATABASE_URL` in `.env`

**Solution 3**: Database doesn't exist
```bash
createdb todo_calendar_dev
```

### Error: "relation does not exist"

You haven't run migrations yet:
```bash
npx prisma migrate dev --name init
```

### Error: "Prisma Client not initialized"

Generate the Prisma Client:
```bash
npx prisma generate
```

## Using Prisma Studio (Optional)

To view and edit your database visually:

```bash
npx prisma studio
```

This opens a GUI at http://localhost:5555 where you can:
- View all todos
- Create test data
- Edit records
- Delete records

## Next Steps

Once the app is running:

1. The home page will show a basic todo list
2. You can view the backlog at `/backlog`
3. Ready to implement the next features (TodoForm, CalendarGrid, etc.)

**Recommended next step:**
```
Build the TodoForm component in components/todos/todo-form.tsx that:
- Has inputs for title, description, and due date
- Uses shadcn/ui form components
- Calls the createTodo Server Action
- Shows in a Dialog when triggered
```
