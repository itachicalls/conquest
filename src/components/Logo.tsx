import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
  /** Tighter padding for header */
  compact?: boolean;
};

export function Logo({
  className = "h-12 w-auto",
  priority = false,
  compact = false,
}: LogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-white shadow-md shadow-black/30 ${
        compact ? "px-1.5 py-0.5" : "px-2.5 py-1.5"
      }`}
    >
      <Image
        src="/images/logo.png"
        alt="Conquest Construction"
        width={280}
        height={120}
        priority={priority}
        className={`object-contain ${className}`}
      />
    </span>
  );
}
