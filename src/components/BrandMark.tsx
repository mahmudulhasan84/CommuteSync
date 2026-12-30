import React from "react";

export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#0F172A" />
      <path
        d="M8.5 23.5C12.5 23.5 14 12.5 18 12.5C22 12.5 23.5 23.5 27.5 23.5"
        stroke="#2DD4BF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M8.5 12.5H13.5M22.5 23.5H27.5"
        stroke="#059669"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="9" cy="23.5" r="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
      <circle cx="18" cy="12.5" r="3.2" fill="#059669" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="27" cy="23.5" r="3" fill="#FFFFFF" stroke="#2DD4BF" strokeWidth="2" />
    </svg>
  );
}
