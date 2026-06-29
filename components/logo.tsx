type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-medium tracking-tight ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[1.05em] w-[1.05em]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2.5l8 4.1v6c0 4.6-3.2 7.2-8 8.9-4.8-1.7-8-4.3-8-8.9v-6l8-4.1z" />
        <path d="M8.4 12h7.2M12 8.4v7.2" />
      </svg>
      <span>Arcessa</span>
    </span>
  );
}
