type LogoProps = {
  className?: string;
  /** Tighter sizing for header */
  compact?: boolean;
};

export function Logo({
  className = "h-12 w-auto",
  compact = false,
}: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Conquest Construction"
      className={`logo-mark inline-block shrink-0 ${compact ? "logo-mark--compact" : ""} ${className}`}
    />
  );
}
