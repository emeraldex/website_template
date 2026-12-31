import { getTemplate, packageLabel, packagesUrl } from '@/templates/registry';

/**
 * Which website package a template belongs to, for people choosing a site.
 * Each template's footer renders one in its own style.
 *
 * Gallery-only: remove it from the footer when a template is spun out into its
 * own site.
 */
export function PackageNote({
  slug,
  lang = 'en',
  className,
  labelClassName,
  linkClassName,
}: {
  slug: string;
  lang?: 'en' | 'ms';
  className?: string;
  labelClassName?: string;
  linkClassName?: string;
}) {
  const info = getTemplate(slug)?.package;
  if (!info) return null;
  const ms = lang === 'ms';

  return (
    <p className={className} data-package={info.name}>
      <span className={labelClassName}>{packageLabel(info.name, lang)}</span>{' '}
      <span>{(ms && info.note.ms) || info.note.en}</span>{' '}
      <a href={packagesUrl} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        {ms ? 'Lihat semua pakej' : 'See the packages'}
        <span className="sr-only">{ms ? ' (dibuka dalam tab baharu)' : ' (opens in a new tab)'}</span>
      </a>
    </p>
  );
}
