import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { he } from "date-fns/locale";
import { toJewishDate, toHebrewJewishDate } from "jewish-date";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type HebrewCalendarProps = React.ComponentProps<typeof DayPicker>;

// Hebrew day names (Sunday to Saturday, but displayed right-to-left)
const hebrewDayNames = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];

// Hebrew month names
const hebrewMonthNames = [
  "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
  "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"
];

function getHebrewDay(date: Date): string {
  try {
    const jewishDate = toJewishDate(date);
    const hebrewDate = toHebrewJewishDate(jewishDate);
    return hebrewDate.day;
  } catch {
    return "";
  }
}

function HebrewCalendar({ className, classNames, showOutsideDays = true, ...props }: HebrewCalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      locale={he}
      dir="rtl"
      className={cn("p-3", className)}
      formatters={{
        formatCaption: (date) => {
          const month = hebrewMonthNames[date.getMonth()];
          const year = date.getFullYear();
          return `${month} ${year}`;
        },
        formatWeekdayName: (date) => {
          return hebrewDayNames[date.getDay()];
        },
      }}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 w-full",
        month: "space-y-4 w-full",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-base font-semibold",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-8 w-8 bg-transparent p-0 opacity-50 hover:opacity-100",
        ),
        nav_button_previous: "absolute right-1",
        nav_button_next: "absolute left-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex w-full",
        head_cell: "text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-14 flex-1 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(buttonVariants({ variant: "ghost" }), "h-14 w-full p-0 font-normal aria-selected:opacity-100 flex flex-col items-center justify-center gap-0.5"),
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ ..._props }) => <ChevronRight className="h-4 w-4" />,
        IconRight: ({ ..._props }) => <ChevronLeft className="h-4 w-4" />,
        DayContent: ({ date, ...contentProps }) => {
          const hebrewDay = getHebrewDay(date);
          return (
            <div className="flex flex-col items-center justify-center leading-tight">
              <span className="text-sm">{date.getDate()}</span>
              <span className="text-[10px] text-muted-foreground leading-none">{hebrewDay}</span>
            </div>
          );
        },
      }}
      {...props}
    />
  );
}
HebrewCalendar.displayName = "HebrewCalendar";

export { HebrewCalendar };
