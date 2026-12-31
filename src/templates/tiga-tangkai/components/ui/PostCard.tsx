import Link from 'next/link';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import type { Post } from '@/templates/tiga-tangkai/data/news';
import { route } from '@/templates/tiga-tangkai/data/site';
import { longDate } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function PostCard({ post, lang }: { post: Post; lang: Lang }) {
  return (
    <Link href={route(`/news/${post.slug}`, lang)} data-crop={post.crop} className="group block">
      <span className="tt-ground block overflow-hidden rounded-md">
        <Pic name={post.image} alt="" sizes="(max-width: 767px) 92vw, 420px" fit={post.estate ? 'cover' : 'contain'} className="aspect-[16/10]" />
      </span>
      <span className="mt-4 block text-[0.95rem] text-ink-soft">{longDate(post.date, lang)}</span>
      <span className="tt-h3 mt-1 block font-serif font-bold decoration-2 underline-offset-4 group-hover:underline">{post.title[lang]}</span>
      <span className="mt-2 block">{post.summary[lang]}</span>
    </Link>
  );
}
