import { useState } from "react";
import { getDomain, getLogoUrl } from "@/lib/schoolPhotos";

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
  const primaryUrl = getLogoUrl(id);
  const domain = getDomain(id);
  const clearbitUrl = domain ? `https://logo.clearbit.com/${domain}` : undefined;

  const [failedPrimary, setFailedPrimary] = useState(false);
  const [failedClearbit, setFailedClearbit] = useState(false);

  const initial = (name || "?").trim().charAt(0).toUpperCase();
  const dim = { width: size, height: size };

  const isClearbitPrimary = primaryUrl?.startsWith("https://logo.clearbit.com/");

  const showPrimary = primaryUrl && !failedPrimary;
  const showClearbitFallback = !showPrimary && !isClearbitPrimary && clearbitUrl && !failedClearbit;

  if (showPrimary) {
    return (
      <div
        className={`${ROUND[rounded]} flex-shrink-0 bg-white border border-border/60 overflow-hidden flex items-center justify-center ${className}`}
        style={dim}
      >
        <img
          src={primaryUrl}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          className="w-full h-full object-contain p-1"
          onError={() => setFailedPrimary(true)}
        />
      </div>
    );
  }

  if (showClearbitFallback) {
    return (
      <div
        className={`${ROUND[rounded]} flex-shrink-0 bg-white border border-border/60 overflow-hidden flex items-center justify-center ${className}`}
        style={dim}
      >
        <img
          src={clearbitUrl}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          className="w-full h-full object-contain p-1"
          onError={() => setFailedClearbit(true)}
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
