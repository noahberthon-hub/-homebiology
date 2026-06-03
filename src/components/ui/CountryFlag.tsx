import Image from "next/image";
import { cn } from "@/lib/utils";

interface CountryFlagProps {
  countryCode: string;
  countryName: string;
  showName?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export default function CountryFlag({
  countryCode,
  countryName,
  showName = false,
  size = "sm",
  className,
}: CountryFlagProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <Image
        src={`https://flagcdn.com/${countryCode.toLowerCase()}.svg`}
        alt={countryName}
        width={size === "sm" ? 18 : 24}
        height={size === "sm" ? 12 : 16}
        className="object-cover rounded-sm"
        unoptimized
      />
      {showName && (
        <span className={cn("font-sans text-sand-600", size === "sm" ? "text-xs" : "text-sm")}>
          {countryName}
        </span>
      )}
    </div>
  );
}
