import Link from 'next/link';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { PostCard } from '@/templates/tiga-tangkai/components/ui/PostCard';
import { newsPage as t } from '@/templates/tiga-tangkai/data/copy';
import { posts, type Post } from '@/templates/tiga-tangkai/data/news';
import { route } from '@/templates/tiga-tangkai/data/site';
import { longDate } from '@/templates/tiga-tangkai/lib/format';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';
import { JsonLd, postSchema } from '@/templates/tiga-tangkai/lib/schema';

export function NewsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop="lada" />
      <ul className="tt-shell grid gap-x-8 gap-y-12 py-16 md:grid-cols-3 lg:py-24">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} lang={lang} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function PostPage({ post, lang }: { post: Post; lang: Lang }) {
  const others = posts.filter((other) => other.slug !== post.slug);
  return (
    <>
      <article>
        <PageTop title={post.title} lang={lang} crop={post.crop} className="!max-w-[62rem] !pb-10">
          <p className="mt-6">
            {longDate(post.date, lang)}, {post.minutes} {t.minutes[lang]}
          </p>
        </PageTop>
        <div data-crop={post.crop} className="tt-ground !bg-none" style={{ backgroundColor: 'var(--g-foot)' }}>
          <Pic name={post.image} alt="" sizes="(max-width: 1100px) 100vw, 1000px" fit={post.estate ? 'cover' : 'contain'} priority className="mx-auto aspect-[16/9] max-w-[62rem]" />
        </div>
        <div className="mx-auto max-w-[44rem] px-5 py-14 text-[1.13rem] leading-[1.7] lg:py-20">
          <p className="mb-8 font-serif text-[1.4rem] font-semibold leading-snug">{post.summary[lang]}</p>
          {post.body.map((part) => (
            <div key={part.text.en} className="mb-7">
              {part.heading ? <h2 className="tt-h3 mb-2">{part.heading[lang]}</h2> : null}
              <p>{part.text[lang]}</p>
            </div>
          ))}
          <Link href={route('/news', lang)} className="tt-link inline-block py-2">
            {t.back[lang]}
          </Link>
        </div>
      </article>
      <section className="bg-canvas-deep">
        <div className="tt-shell py-16">
          <h2 className="tt-h2">{t.next[lang]}</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:max-w-4xl">
            {others.map((other) => (
              <li key={other.slug}>
                <PostCard post={other} lang={lang} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={postSchema(post, lang)} />
    </>
  );
}
