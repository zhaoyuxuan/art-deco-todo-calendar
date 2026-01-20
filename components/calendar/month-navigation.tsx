"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { formatMonthYear } from "@/lib/calendar-utils";

interface MonthNavigationProps {
  currentMonth: Date;
  onMonthChange: (newMonth: Date) => void;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export function MonthNavigation({
  currentMonth,
  onPreviousMonth,
  onNextMonth,
  onToday,
}: MonthNavigationProps) {
  return (
    <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-primary/20 relative">
      {/* Decorative Left Ornament */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 text-primary text-2xl">◆</div>

      {/* Art Deco Month Display */}
      <h2 className="text-4xl font-display font-bold tracking-wider text-center flex-1 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent uppercase">
        {formatMonthYear(currentMonth)}
      </h2>

      {/* Decorative Right Ornament */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-primary text-2xl">◆</div>

      {/* Navigation Controls with Art Deco Styling */}
      <div className="flex gap-3 ml-8">
        <Button
          variant="outline"
          size="icon"
          onClick={onPreviousMonth}
          aria-label="Previous month"
          className="border-2 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
        >
          <ChevronLeft className="h-5 w-5 text-primary" />
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onToday}
          aria-label="Go to today"
          className="border-2 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 font-semibold tracking-wider px-6"
        >
          <Calendar className="h-4 w-4 mr-2 text-primary" />
          <span className="text-primary">TODAY</span>
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onNextMonth}
          aria-label="Next month"
          className="border-2 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
        >
          <ChevronRight className="h-5 w-5 text-primary" />
        </Button>
      </div>

      {/* Decorative Bottom Border Diamond */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
        <div className="w-3 h-3 bg-primary rotate-45"></div>
      </div>
    </div>
  );
}
