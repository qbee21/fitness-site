import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-32 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-950 shadow-sm transition-colors outline-none placeholder:text-stone-400 focus-visible:border-stone-400 disabled:cursor-not-allowed disabled:opacity-50",
        className,
        "resize-none",
      )}
      {...props}
    />
  );
}

export { Textarea };
