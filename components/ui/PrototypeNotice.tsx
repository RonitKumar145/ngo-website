interface PrototypeNoticeProps {
  label?: string;
  message?: string;
  variant?: "badge" | "banner" | "inline";
  className?: string;
}

export default function PrototypeNotice({
  label = "PROTOTYPE CONTENT",
  message = "Information and organizational details are subject to verification.",
  variant = "badge",
  className = "",
}: PrototypeNoticeProps) {
  if (variant === "banner") {
    return (
      <div className={`bg-surface-container border border-divider rounded-md px-4 py-2.5 text-xs text-on-surface-variant flex flex-wrap items-center gap-2 ${className}`}>
        <span className="font-label-caps text-label-caps text-primary tracking-wider uppercase font-semibold text-[11px]">
          {label}
        </span>
        <span className="text-divider">|</span>
        <span className="font-body-md text-on-surface-variant text-xs">{message}</span>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <span className={`inline-flex items-center gap-1.5 text-[11px] font-label-caps text-secondary uppercase tracking-wider ${className}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        {label}
      </span>
    );
  }

  // Default "badge"
  return (
    <div className={`inline-flex items-center gap-2 border border-divider bg-surface px-3 py-1 rounded text-xs text-on-surface-variant ${className}`}>
      <span className="font-label-caps text-label-caps text-primary tracking-wider uppercase font-semibold text-[11px]">
        {label}
      </span>
      {message && (
        <>
          <span className="text-divider">|</span>
          <span className="font-body-md text-on-surface-variant text-[11px]">{message}</span>
        </>
      )}
    </div>
  );
}
