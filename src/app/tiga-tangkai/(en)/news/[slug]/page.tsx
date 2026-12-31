import { notFound } from 'next/navigation';
import { postBySlug, posts } from '@/templates/tiga-tangkai/data/news';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { PostPage } from '@/templates/tiga-tangkai/pages/News';

type Props = { params: { slug: string } };

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const post = postBySlug(params.slug);
  return post ? pageMeta(`/news/${post.slug}`, 'en', post.title, post.summary) : {};
}

export default function Page({ params }: Props) {
  const post = postBySlug(params.slug);
  if (!post) notFound();
  return <PostPage post={post} lang="en" />;
}
