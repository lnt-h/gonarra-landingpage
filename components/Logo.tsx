type Props = { className?: string; tone?: "light" | "dark"; showWordmark?: boolean };

export function LogoMark({ className = "h-7 w-auto", stroke = "#0B3045" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 78.6462 98.8539" className={className} aria-hidden="true">
      <path
        d="M56.8 37.6846C56.8 49.7499 47.0192 59.5308 34.9539 59.5308C22.8886 59.5308 13.1077 49.7499 13.1077 37.6846C13.1077 25.6193 22.8886 15.8385 34.9539 15.8385C47.0192 15.8385 56.8 25.6193 56.8 37.6846Z"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="15.2923"
      />
      <path
        d="M55.7077 24.5769V64.4462C55.7077 80.2846 46.4231 91.2077 32.2231 91.2077C21.8462 91.2077 14.2 87.9308 7.6462 81.9231"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="15.2923"
      />
      <circle cx="71.5461" cy="7.1" r="7.1" fill="#F1BE49" />
    </svg>
  );
}

export function Logo({ className = "", tone = "light", showWordmark = true }: Props) {
  const dark = tone === "dark";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-7 w-auto" stroke={dark ? "#FFFFFF" : "#0B3045"} />
      {showWordmark && (
        <span className={`font-display text-[1.375rem] font-bold tracking-tight ${dark ? "text-white" : "text-navy"}`}>
          Gon<span className={dark ? "text-teal-light" : "text-teal"}>arra</span>
        </span>
      )}
    </span>
  );
}
