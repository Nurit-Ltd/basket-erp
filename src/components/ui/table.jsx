import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const tableVariants = cva("w-full caption-bottom text-sm", {
  variants: {
    variant: {
      default: "",
      primary:
        "font-archivo border-separate border-spacing-x-0 border-spacing-y-0.5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const tableHeaderVariants = cva("", {
  variants: {
    variant: {
      default: "[&_tr]:border-b",
      primary:
        "sticky top-[158px] z-30 border-b border-neutral-1100/6 bg-neutral-100",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const tableRowVariants = cva("transition-colors", {
  variants: {
    variant: {
      default: "border-b hover:bg-muted/50 data-[state=selected]:bg-muted",
      primary:
        "group cursor-pointer border-none transition-all duration-300 data-[selected=true]:pointer-events-auto",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const tableHeadVariants = cva("text-left align-middle font-medium", {
  variants: {
    variant: {
      default:
        "h-10 px-2 text-muted-foreground [&:has([role=checkbox])]:pr-0 *:[[role=checkbox]]:translate-y-[2px]",
      primary:
        "sticky top-[158px] z-30 h-fit border-b border-[rgba(9,30,66,0.06)] bg-neutral-100 px-2 py-1 text-xs font-semibold text-neutral-700",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const tableCellVariants = cva("align-middle", {
  variants: {
    variant: {
      default:
        "p-2 [&:has([role=checkbox])]:pr-0 *:[[role=checkbox]]:translate-y-[2px]",
      primary:
        "p-2 bg-transparent group-hover:[&:is(.bg-transparent)]:bg-neutral-1100/6 first:rounded-l-md last:rounded-r-md",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const Table = React.forwardRef(({ className, variant, ...props }, ref) => (
  <div
    className={cn(
      "scrollbar-hide relative w-full",
      variant === "primary" ? "overflow-visible" : "overflow-auto",
    )}
  >
    <table
      ref={ref}
      className={cn(tableVariants({ variant }), className)}
      {...props}
    />
  </div>
));
Table.displayName = "Table";

const TableHeader = React.forwardRef(
  ({ className, variant, ...props }, ref) => (
    <thead
      ref={ref}
      className={cn(tableHeaderVariants({ variant }), className)}
      {...props}
    />
  ),
);
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
));
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
      className,
    )}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef(({ className, variant, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(tableRowVariants({ variant }), className)}
    {...props}
  />
));
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef(({ className, variant, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(tableHeadVariants({ variant }), className)}
    {...props}
  />
));
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef(({ className, variant, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(tableCellVariants({ variant }), className)}
    {...props}
  />
));
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("text-muted-foreground mt-4 text-sm", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
};
