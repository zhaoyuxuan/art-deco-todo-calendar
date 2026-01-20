"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { List, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface ViewToggleProps {
  currentView: "list" | "calendar";
}

export function ViewToggle({ currentView }: ViewToggleProps) {
  const router = useRouter();

  const handleViewChange = (view: "list" | "calendar") => {
    router.push(`/?view=${view}`);
  };

  return (
    <div className="flex gap-3 items-center">
      <span className="text-primary text-sm">◇</span>
      <Button
        variant={currentView === "list" ? "default" : "outline"}
        size="sm"
        onClick={() => handleViewChange("list")}
        className={cn(
          "border-2 transition-all duration-300 font-semibold tracking-wider",
          currentView === "list"
            ? "bg-primary border-primary hover:bg-primary/90"
            : "border-primary/30 hover:border-primary hover:bg-primary/10"
        )}
      >
        <List className="h-4 w-4 mr-2" />
        <span className="uppercase text-xs">List</span>
      </Button>
      <Button
        variant={currentView === "calendar" ? "default" : "outline"}
        size="sm"
        onClick={() => handleViewChange("calendar")}
        className={cn(
          "border-2 transition-all duration-300 font-semibold tracking-wider",
          currentView === "calendar"
            ? "bg-primary border-primary hover:bg-primary/90"
            : "border-primary/30 hover:border-primary hover:bg-primary/10"
        )}
      >
        <Calendar className="h-4 w-4 mr-2" />
        <span className="uppercase text-xs">Calendar</span>
      </Button>
      <span className="text-primary text-sm">◇</span>
    </div>
  );
}
