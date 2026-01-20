import type { Metadata } from "next";
import { TodoForm } from "@/components/todos/todo-form";

export const metadata: Metadata = {
  title: "Todo Calendar",
  description: "A calendar-based todo management app",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Art Deco Header with Golden Accent */}
      <header className="border-b-2 border-primary/20 bg-gradient-to-r from-background via-primary/5 to-background shadow-lg relative">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>

        <div className="container mx-auto px-6 py-6 flex items-center justify-between relative">
          {/* Art Deco Title with Ornamental Elements */}
          <div className="flex items-center gap-4">
            <span className="text-primary text-3xl">◆</span>
            <h1 className="text-3xl font-bold tracking-wide bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              TÂCHE ÉLÉGANTE
            </h1>
            <span className="text-primary text-3xl">◆</span>
          </div>

          {/* New Todo Button with Art Deco Styling */}
          <TodoForm />
        </div>

        {/* Decorative Bottom Border */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64">
          <div className="art-deco-divider"></div>
        </div>
      </header>

      {/* Main Content with Elegant Spacing */}
      <main className="container mx-auto px-6 py-12 art-deco-fade-in">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Art Deco Footer Accent */}
      <div className="fixed bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none"></div>
    </div>
  );
}
