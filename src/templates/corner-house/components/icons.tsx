/**
 * Hand-drawn line-art icon set. Everything is stroke-based and inherits
 * `currentColor`, so icons sit naturally in hairlines, accent bullets or
 * body text without extra styling.
 */
type IconProps = {
  className?: string;
  strokeWidth?: number;
};

const base = (className?: string) => ({
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true,
  focusable: false as const,
});

/** The logo mark: a coffee cup on a saucer. */
export function CupIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M7 12h15v5.5c0 4.1-3.4 7.5-7.5 7.5S7 21.6 7 17.5V12Z" />
      <path d="M22 13.5h1.5a3.5 3.5 0 0 1 0 7H21" />
      <path d="M4 27.5h21" />
      <path d="M12 8.5c1.2-1.1-.5-2.2.5-3.5M17 8.5c1.2-1.1-.5-2.2.5-3.5" />
    </svg>
  );
}

export function MugIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M7 10h14v13a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V10Z" />
      <path d="M21 13h2.5a3 3 0 0 1 3 3v1.5a3 3 0 0 1-3 3H21" />
      <path d="M7 14h14" className="opacity-60" />
      <path d="M12 6.5c1-1-.4-2 .5-3M16.5 6.5c1-1-.4-2 .5-3" className="opacity-70" />
    </svg>
  );
}

export function CroissantIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M4 19c1.5-6 6.5-10 12-10s10.5 4 12 10c-2 1.6-4.4 2-6.5 1.2L16 24l-5.5-3.8C8.4 21 6 20.6 4 19Z" />
      <path d="M10.5 20.2 12 11.5M21.5 20.2 20 11.5M16 24V9" />
    </svg>
  );
}

/** A small four-point sparkle — the recurring accent on bullets and dividers. */
export function SparkIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M16 4c.9 6.2 3.8 9.1 10 10-6.2.9-9.1 3.8-10 10-.9-6.2-3.8-9.1-10-10 6.2-.9 9.1-3.8 10-10Z" />
      <path d="M25 22.5c.3 2 1.2 2.9 3.2 3.2-2 .3-2.9 1.2-3.2 3.2-.3-2-1.2-2.9-3.2-3.2 2-.3 2.9-1.2 3.2-3.2Z" />
    </svg>
  );
}

export function CakeIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M5 26V17c0-1.7 1.3-3 3-3h16c1.7 0 3 1.3 3 3v9" />
      <path d="M3 26h26" />
      <path d="M5 20c2.4 1.8 4.8 1.8 7.3 0 2.4 1.8 4.9 1.8 7.3 0 2.4 1.8 4.9 1.8 7.4 0" />
      <path d="M16 14V9" />
      <path d="M16 6.5c1.6 1 1.6 2.5 0 2.5s-1.6-1.5 0-2.5Z" />
    </svg>
  );
}

export function ClockIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <circle cx="16" cy="16" r="11" />
      <path d="M16 9.5V16l4.5 3" />
    </svg>
  );
}

export function PinIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M16 28s9-8 9-14a9 9 0 0 0-18 0c0 6 9 14 9 14Z" />
      <circle cx="16" cy="14" r="3.4" />
    </svg>
  );
}

export function PhoneIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M11 5.5 14 11l-2.6 2.3a15 15 0 0 0 7.3 7.3L21 18l5.5 3-1.4 4.2c-.3 1-1.3 1.6-2.3 1.4C13 25 7 19 5.4 10.2c-.2-1 .4-2 1.4-2.3L11 5.5Z" />
    </svg>
  );
}

export function ChatIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M16 5.5c6 0 10.5 4 10.5 9s-4.5 9-10.5 9c-1.4 0-2.8-.2-4-.6L6 25l1.4-4.6C6.2 18.8 5.5 16.8 5.5 14.5c0-5 4.5-9 10.5-9Z" />
      <path d="M11.5 14.5h.01M16 14.5h.01M20.5 14.5h.01" strokeWidth={2.4} />
    </svg>
  );
}

export function MailIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <rect x="4" y="8" width="24" height="16" rx="3" />
      <path d="m5 10 11 8 11-8" />
    </svg>
  );
}

export function SearchIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <circle cx="14.5" cy="14.5" r="8.5" />
      <path d="m21 21 6 6" />
    </svg>
  );
}

export function CloseIcon({ className, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="m8 8 16 16M24 8 8 24" />
    </svg>
  );
}

export function CheckIcon({ className, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="m6 17 6.5 6L26 9" />
    </svg>
  );
}

export function ChevronIcon({ className, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="m12 7 9 9-9 9" />
    </svg>
  );
}

export function PlusIcon({ className, strokeWidth = 1.7 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M16 7v18M7 16h18" />
    </svg>
  );
}

export function MinusIcon({ className, strokeWidth = 1.7 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M7 16h18" />
    </svg>
  );
}

export function GridIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <rect x="5" y="5" width="9" height="9" rx="2" />
      <rect x="18" y="5" width="9" height="9" rx="2" />
      <rect x="5" y="18" width="9" height="9" rx="2" />
      <rect x="18" y="18" width="9" height="9" rx="2" />
    </svg>
  );
}

export function ListIcon({ className, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M11 8h16M11 16h16M11 24h16" />
      <circle cx="6" cy="8" r="1.3" />
      <circle cx="6" cy="16" r="1.3" />
      <circle cx="6" cy="24" r="1.3" />
    </svg>
  );
}

export function InstagramIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <rect x="5" y="5" width="22" height="22" rx="7" />
      <circle cx="16" cy="16" r="5.5" />
      <circle cx="22.6" cy="9.4" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function TiktokIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M18.5 5v14.2a4.8 4.8 0 1 1-4.8-4.8c.5 0 1 .06 1.4.2" />
      <path d="M18.5 8.4c1 2 2.9 3.3 5.5 3.5" />
    </svg>
  );
}

export function FacebookIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M19.5 28V17.5h3.6l.6-4.4h-4.2V10c0-1.3.4-2.1 2.2-2.1H24V4.1A30 30 0 0 0 20.6 4c-3.4 0-5.7 2-5.7 5.6v3.5H11v4.4h3.9V28" />
    </svg>
  );
}
