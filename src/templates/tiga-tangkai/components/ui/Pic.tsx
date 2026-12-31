import Image from 'next/image';
import { cx, picture } from '@/templates/tiga-tangkai/lib/format';

/** A picture that fills its frame. Give the frame a shape with `className`. */
export function Pic({ name, alt, sizes, className, fit = 'cover', priority }: { name: string; alt: string; sizes: string; className?: string; fit?: 'cover' | 'contain'; priority?: boolean }) {
  return (
    <span className={cx('tt-pour relative block overflow-hidden', className)}>
      <Image src={picture(name)} alt={alt} fill sizes={sizes} priority={priority} className={fit === 'cover' ? 'object-cover' : 'object-contain'} />
    </span>
  );
}
