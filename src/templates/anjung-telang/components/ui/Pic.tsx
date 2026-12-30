import Image from 'next/image';
import { pictures, sizeOf, type PictureName } from '@/templates/anjung-telang/data/gallery';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { picture } from '@/templates/anjung-telang/lib/format';

/** One of the site's pictures. Pass `alt=""` when nearby text already says what it shows. */
export function Pic({
  name,
  lang,
  alt,
  className,
  priority,
}: {
  name: PictureName;
  lang: Lang;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  const info = pictures[name];
  return (
    <Image
      src={picture(name)}
      alt={alt ?? info.alt[lang]}
      {...sizeOf[info.shape]}
      // The placeholders are small SVGs. Remove `unoptimized` once real photos are in.
      unoptimized
      priority={priority}
      className={className}
    />
  );
}
