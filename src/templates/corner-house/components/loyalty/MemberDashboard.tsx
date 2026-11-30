'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button, ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { CheckIcon, SparkIcon, MugIcon } from '@/templates/corner-house/components/icons';
import { nextTier, rewards, tierForPoints } from '@/templates/corner-house/data/loyalty';
import {
  clearMember,
  readMember,
  saveMember,
  type Activity,
  type Member,
} from '@/templates/corner-house/lib/loyalty-member';
import { cx, formatDate } from '@/templates/corner-house/lib/format';
import { site, route } from '@/templates/corner-house/data/site';

const accent: Record<string, { text: string; stroke: string; soft: string }> = {
  secondary: { text: 'text-secondary-deep', stroke: 'rgb(var(--secondary))', soft: 'bg-secondary-soft' },
  primary: { text: 'text-primary-deep', stroke: 'rgb(var(--primary))', soft: 'bg-primary-soft' },
  ink: { text: 'text-paper', stroke: 'rgb(var(--ink))', soft: 'bg-ink' },
};

/** Demo visits, so "log a visit" has something plausible to add. */
const sampleVisits: Array<Omit<Activity, 'date'>> = [
  { label: 'Breakfast for two', points: 108 },
  { label: 'Flat white & a croissant', points: 40 },
  { label: 'Lunch with friends', points: 96 },
  { label: 'Coffee and cake', points: 48 },
];

export function MemberDashboard() {
  const [member, setMember] = useState<Member | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setMember(readMember());
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <div className="plate h-96 animate-pulse" aria-hidden />;
  }

  if (!member) {
    return (
      <div className="plate p-12 text-center">
        <MugIcon className="mx-auto h-12 w-12 text-secondary-deep" />
        <h1 className="mt-6 font-serif text-3xl">You are not a member yet.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          The {site.brand.loyaltyName} is in preview, so memberships are saved on this device only. Join and your dashboard
          appears here — points, tier and all.
        </p>
        <ButtonLink href={route('/loyalty#join')} className="mt-8">
          Join the {site.brand.loyaltyName}
        </ButtonLink>
      </div>
    );
  }

  const tier = tierForPoints(member.points);
  const upcoming = nextTier(member.points);
  const tone = accent[tier.accent];
  const span = upcoming ? upcoming.threshold - tier.threshold : 1;
  const progress = upcoming
    ? Math.min(1, (member.points - tier.threshold) / span)
    : 1;
  const unlocked = rewards.filter((reward) => member.points >= reward.points);
  const nextReward = rewards.find((reward) => member.points < reward.points);

  const logVisit = () => {
    const visit = sampleVisits[member.activity.length % sampleVisits.length];
    const updated: Member = {
      ...member,
      points: member.points + visit.points + 20,
      activity: [
        { date: new Date().toISOString(), label: visit.label, points: visit.points + 20 },
        ...member.activity,
      ],
    };
    saveMember(updated);
    setMember(updated);
  };

  const signOut = () => {
    clearMember();
    setMember(null);
  };

  const circumference = 2 * Math.PI * 54;

  return (
    <div>
      <div className="grid gap-7 lg:grid-cols-[1.1fr_1fr]">
        {/* ------------------------------------------------ points card */}
        <div className="plate p-8 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="label text-secondary-deep">{site.brand.loyaltyName} member</p>
              <h1 className="mt-3 font-serif text-4xl leading-tight">
                Hello again, {member.name.split(' ')[0]}.
              </h1>
              <p className="mt-2 text-[0.85rem] text-ink-soft">
                {member.memberId} · joined {formatDate(member.joinedAt.slice(0, 10))}
              </p>
            </div>
            <span className={cx('rounded-full px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.16em]', tone.soft, tone.text)}>
              {tier.name}
            </span>
          </div>

          <div className="mt-9 flex flex-col items-center gap-8 sm:flex-row sm:gap-10">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgb(var(--canvas-deep))" strokeWidth="10" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke={tone.stroke}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: circumference * (1 - progress) }}
                  transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
                />
              </svg>
              <div className="absolute inset-0 grid place-content-center text-center">
                <span className="font-serif text-3xl text-ink">
                  {member.points.toLocaleString()}
                </span>
                <span className="mt-1 text-[0.6rem] uppercase tracking-label text-secondary-deep">points</span>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              {upcoming ? (
                <>
                  <p className="font-serif text-[1.3rem] leading-snug">
                    {(upcoming.threshold - member.points).toLocaleString()} points to {upcoming.name}
                  </p>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                    {upcoming.tagline} About{' '}
                    {Math.ceil((upcoming.threshold - member.points) / 90)} more visits at your
                    usual order.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-serif text-[1.3rem] leading-snug">
                    Top tier — you are {tier.name}.
                  </p>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                    Thank you for being one of our regulars. Enjoy every perk on the list.
                  </p>
                </>
              )}

              <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                <Button size="sm" onClick={logVisit}>
                  Log today&apos;s visit
                </Button>
                <Button size="sm" variant="quiet" onClick={signOut}>
                  Sign out
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------ perks */}
        <div className="plate p-8 sm:p-10">
          <h2 className="font-serif text-2xl">Your {tier.name} perks</h2>
          <ul className="mt-6 space-y-3.5">
            {tier.perks.map((perk) => (
              <li key={perk} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-soft">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-secondary-deep" />
                {perk}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-tile border border-secondary/25 bg-canvas-deep/60 p-6">
            <p className="label text-secondary-deep">Birthday month</p>
            <p className="mt-2 font-serif text-xl">{member.birthdayMonth}</p>
            <p className="mt-1 text-[0.85rem] text-ink-soft">
              We will have something warm waiting.
            </p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------ rewards */}
      <SectionDivider motif="cup" label="Ready to redeem" className="mt-16" />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => {
          const available = member.points >= reward.points;
          return (
            <div
              key={reward.points}
              className={cx(
                'rounded-card border p-6 transition-colors',
                available
                  ? 'border-secondary/45 bg-secondary-soft/30'
                  : 'border-secondary/20 bg-paper/60',
              )}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-2xl text-ink">
                  {reward.points.toLocaleString()}
                </span>
                <span
                  className={cx(
                    'text-[0.62rem] uppercase tracking-[0.14em]',
                    available ? 'text-secondary-deep' : 'text-ink-soft/60',
                  )}
                >
                  {available ? 'Ready' : `${(reward.points - member.points).toLocaleString()} to go`}
                </span>
              </div>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{reward.label}</p>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-[0.85rem] text-ink-soft">
        {unlocked.length > 0
          ? `${unlocked.length} reward${unlocked.length === 1 ? '' : 's'} waiting for you at the counter.`
          : `Your first reward — ${nextReward?.label.toLowerCase()} — is ${
              nextReward ? (nextReward.points - member.points).toLocaleString() : 0
            } points away.`}
      </p>

      {/* ------------------------------------------------ activity */}
      <SectionDivider motif="mug" label="Your last few visits" className="mt-16" />

      <ul className="mt-10 divide-y divide-secondary/20 overflow-hidden rounded-card border border-secondary/25 bg-paper">
        {member.activity.slice(0, 8).map((entry, index) => (
          <li key={`${entry.date}-${index}`} className="flex items-center gap-5 px-6 py-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-secondary/30 bg-canvas text-secondary-deep">
              <SparkIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.95rem] text-ink">{entry.label}</p>
              <p className="text-[0.78rem] text-ink-soft">{formatDate(entry.date.slice(0, 10))}</p>
            </div>
            <span className="font-serif text-[1.05rem] text-primary-deep">+{entry.points}</span>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center text-[0.75rem] italic text-ink-soft">
        Preview: points are saved on this device only and cannot yet be redeemed in the cafe.
      </p>
    </div>
  );
}
