import { useState } from "react";
import { getLogoUrl } from "@/lib/schoolPhotos";

type Props = {
  id: string;
  name: string;
  color?: string;
  size?: number;
  rounded?: "md" | "lg" | "xl" | "full";
  className?: string;
};

const ROUND: Record<NonNullable<Props["rounded"]>, string> = {
  md: "rounded-md", lg: "rounded-lg", xl: "rounded-xl", full: "rounded-full",
};

export default function SchoolLogo({ id, name, color = "#7C3AED", size = 32, rounded = "lg", className = "" }: Props) {
  const url = getLogoUrl(id);
  const [failed, setFailed] = useState(false);
  const initial = (name || "?").trim().charAt(0).toUpperCase();
  const dim = { width: size, height: size };

  if (url && !failed) {
    return (
      <div
        className={`${ROUND[rounded]} flex-shrink-0 bg-white border border-border/60 overflow-hidden flex items-center justify-center ${className}`}
        style={dim}
      >
        <img
          src={url}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          className="w-full h-full object-contain p-1"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }
  return (
    <div
      className={`${ROUND[rounded]} flex-shrink-0 flex items-center justify-center text-white font-black ${className}`}
      style={{ ...dim, backgroundColor: color, fontSize: Math.max(10, Math.round(size * 0.45)) }}
      aria-label={`${name} logo`}
    >
      {initial}
    </div>
  );
}
