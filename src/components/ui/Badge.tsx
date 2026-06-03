import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "forest" | "sand" | "outline";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-sans font-medium tracking-wider uppercase px-2.5 py-1",
        {
          "bg-sand-100 text-sand-700":              variant === "default",
          "bg-forest-100 text-forest-700":          variant === "forest",
          "bg-sand-200 text-sand-800":              variant === "sand",
          "border border-sand-300 text-sand-600":   variant === "outline",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
