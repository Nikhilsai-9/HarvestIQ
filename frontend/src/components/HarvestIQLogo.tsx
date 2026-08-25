import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
  showTagline?: boolean;
}

export default function HarvestIQLogo({
  className = "",
  size = "md",
  href = "/dashboard",
  showTagline = false,
}: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const imgSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/harvestiq-icon.png"
        alt="HarvestIQ"
        className={`${imgSizes[size]} object-contain rounded-lg flex-shrink-0`}
        onError={(e) => {
          // Fallback if image path differs
          (e.target as HTMLElement).style.display = "none";
        }}
      />
      <div>
        <div className={`font-display font-extrabold tracking-tight text-slate-900 ${sizeClasses[size]}`}>
          Harvest<span className="text-emerald-600">IQ</span>
        </div>
        {showTagline && (
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 block -mt-0.5">
            Agricultural Decision Intelligence
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="hover:opacity-95 transition no-underline">
        {content}
      </Link>
    );
  }

  return content;
}
