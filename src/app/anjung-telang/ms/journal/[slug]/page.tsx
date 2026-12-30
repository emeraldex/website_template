import { notFound } from 'next/navigation';
import { postBySlug, posts } from '@/templates/anjung-telang/data/journal';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { PostPage } from '@/templates/anjung-telang/pages/Journal';

type Props = { params: { slug: string } };

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const post = postBySlug(params.slug);
  return post ? pageMeta(`/journal/${post.slug}`, 'ms', post.title, post.summary) : {};
}

export default function Page({ params }: Props) {
  const post = postBySlug(params.slug);
  if (!post) notFound();
  return <PostPage post={post} lang="ms" />;
}
