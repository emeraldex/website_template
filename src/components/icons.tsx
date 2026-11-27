/**
 * Hand-drawn line-art icon set. Everything is stroke-based and inherits
 * `currentColor`, so icons sit naturally in gold rules, sage bullets or
 * espresso text without extra styling.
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

export function TeapotIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M7 16c0-4.4 4-7.5 9-7.5s9 3.1 9 7.5-4 8-9 8-9-3.6-9-8Z" />
      <path d="M7 14.5c-2.2.3-3.6 1.3-4.5 2.8 1 1.6 2.4 2.6 4.5 3" />
      <path d="M25 12.6c2.6.4 4 2 4 4.2 0 2.1-1.3 3.5-3.4 4" />
      <path d="M11 9.6c3.2-1.7 6.8-1.7 10 0" />
      <path d="M16 8.5V6" />
      <circle cx="16" cy="5" r="1.2" />
      <path d="M11 24.5h10" />
    </svg>
  );
}

export function TeacupIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M6.5 12.5h15v4.2c0 4-3.4 7.3-7.5 7.3S6.5 20.7 6.5 16.7V12.5Z" />
      <path d="M21.5 14.5c2.6 0 4 1.3 4 3.3s-1.5 3.2-4 3.2" />
      <path d="M5 27h20" />
      <path d="M12 9c1.4-1.2-.6-2.4.6-3.8M17 9c1.4-1.2-.6-2.4.6-3.8" className="opacity-70" />
    </svg>
  );
}

export function SconeIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M4 22c0-5.5 5.4-10 12-10s12 4.5 12 10" />
      <path d="M3 22h26" />
      <path d="M9 17c4.6-2.6 9.4-2.6 14 0" />
    </svg>
  );
}

export function SprigIcon({ className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(className)} strokeWidth={strokeWidth}>
      <path d="M16 29V7" />
      <path d="M16 22c-4 0-6-1.8-6-5 3.6-.4 6 1.4 6 5Z" />
      <path d="M16 17c4 0 6-1.8 6-5-3.6-.4-6 1.4-6 5Z" />
      <path d="M16 12c-3.4 0-5-1.6-5-4.4 3 0 5 1.6 5 4.4Z" />
      <circle cx="16" cy="5" r="2" />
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

export const categoryIcons = {
  tea: TeapotIcon,
  coffee: TeacupIcon,
  chocolate: TeacupIcon,
  matcha: TeacupIcon,
  soda: TeacupIcon,
  soup: SconeIcon,
  snacks: SconeIcon,
  sandwiches: SconeIcon,
  mains: CakeIcon,
  sides: SprigIcon,
  sweets: CakeIcon,
} as const;
