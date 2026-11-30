'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/templates/corner-house/components/ui/Button';
import { Field, Input, Select } from '@/templates/corner-house/components/ui/Field';
import { SparkIcon } from '@/templates/corner-house/components/icons';
import {
  createMember,
  memberSchema,
  months,
  saveMember,
  WELCOME_POINTS,
  type MemberInput,
} from '@/templates/corner-house/lib/loyalty-member';
import { site, route } from '@/templates/corner-house/data/site';

export function JoinForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MemberInput>({
    resolver: zodResolver(memberSchema),
    defaultValues: { birthdayMonth: 'January' },
  });

  const onSubmit = async (values: MemberInput) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    saveMember(createMember(values));
    router.push(route('/loyalty/dashboard'));
  };

  return (
    <form
      id="join"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="plate scroll-mt-28 p-7 sm:p-10"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full border border-secondary/40 bg-secondary-soft text-secondary-deep">
          <SparkIcon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-serif text-2xl leading-tight">Join in a minute</h2>
          <p className="text-[0.85rem] text-ink-soft">
            {WELCOME_POINTS} points land the moment you join.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="member-name" required error={errors.name?.message}>
          <Input
            id="member-name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
          />
        </Field>

        <Field label="Email" htmlFor="member-email" required error={errors.email?.message}>
          <Input
            id="member-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
        </Field>

        <Field
          label="Phone"
          htmlFor="member-phone"
          error={errors.phone?.message}
          hint="Optional — handy at the counter."
        >
          <Input id="member-phone" type="tel" autoComplete="tel" placeholder="+60 12-345 6789" {...register('phone')} />
        </Field>

        <Field
          label="Birthday month"
          htmlFor="member-birthday"
          hint="So we know when to bake."
          error={errors.birthdayMonth?.message}
        >
          <Select id="member-birthday" {...register('birthdayMonth')}>
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Button type="submit" size="lg" className="mt-8 w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Planting…' : `Join the ${site.brand.loyaltyName}`}
      </Button>

      <p className="mt-4 text-center text-[0.75rem] text-ink-soft">
        The {site.brand.loyaltyName} is in preview: your membership and points are saved on this device only, and cannot yet be used in the cafe.
      </p>
    </form>
  );
}
