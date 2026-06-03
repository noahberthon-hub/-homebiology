import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-sans font-medium transition-all duration-200 rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-charcoal text-cream hover:bg-sand-800 active:bg-sand-900":
              variant === "primary",
            "bg-sand-100 text-charcoal hover:bg-sand-200 border border-sand-300":
              variant === "secondary",
            "bg-transparent text-charcoal hover:bg-sand-100":
              variant === "ghost",
            "bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-cream":
              variant === "outline",
          },
          {
            "text-xs px-4 py-2 tracking-widest uppercase":   size === "sm",
            "text-sm px-6 py-3 tracking-widest uppercase":   size === "md",
            "text-sm px-8 py-4 tracking-widest uppercase":   size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
