import { z } from 'zod';
import { site } from '@/templates/corner-house/data/site';

/**
 * Mock membership store. Everything lives in localStorage so the dashboard is
 * demonstrable without a backend — replace these four functions with API calls
 * and the UI is unchanged.
 */
export const MEMBER_STORAGE_KEY = 'cafe-site-member';

export const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const memberSchema = z.object({
  name: z.string().trim().min(2, 'What should we call you?'),
  email: z.string().trim().email('We send rewards here.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{6,}$/, 'That does not look like a phone number.')
    .optional()
    .or(z.literal('')),
  birthdayMonth: z.enum(months),
});

export type MemberInput = z.infer<typeof memberSchema>;

export type Activity = { date: string; label: string; points: number };

export type Member = {
  name: string;
  email: string;
  phone?: string;
  birthdayMonth: string;
  memberId: string;
  joinedAt: string;
  points: number;
  activity: Activity[];
};

export const WELCOME_POINTS = 150;

export function createMember(input: MemberInput): Member {
  const joinedAt = new Date().toISOString();
  return {
    name: input.name,
    email: input.email,
    phone: input.phone || undefined,
    birthdayMonth: input.birthdayMonth,
    memberId: `MBR-${Math.abs(hash(input.email)) % 900000 + 100000}`,
    joinedAt,
    points: WELCOME_POINTS,
    activity: [{ date: joinedAt, label: `Welcome to the ${site.brand.loyaltyName}`, points: WELCOME_POINTS }],
  };
}

export function readMember(): Member | null {
  try {
    const raw = window.localStorage.getItem(MEMBER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Member) : null;
  } catch {
    return null;
  }
}

export function saveMember(member: Member) {
  window.localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(member));
}

export function clearMember() {
  window.localStorage.removeItem(MEMBER_STORAGE_KEY);
}

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h << 5) - h + value.charCodeAt(i);
    h |= 0;
  }
  return h;
}
