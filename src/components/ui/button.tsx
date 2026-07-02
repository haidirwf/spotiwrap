import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1DB954] disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98] duration-150",
          {
            // Variants
            "bg-[#1DB954] text-white hover:bg-[#1ED760] font-semibold":
              variant === "default",
            "border border-[#27272A] bg-transparent text-white hover:bg-[#27272A]":
              variant === "outline",
            "hover:bg-[#27272A] text-[#A1A1AA] hover:text-white":
              variant === "ghost",
            "text-[#1DB954] underline-offset-4 hover:underline bg-transparent p-0":
              variant === "link",
            // Sizes
            "h-10 px-4 py-2": size === "default",
            "h-8 rounded-lg px-3 text-xs": size === "sm",
            "h-12 px-8 text-base": size === "lg",
            "h-10 w-10 p-0": size === "icon",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
