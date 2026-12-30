import Link from 'next/link';
import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { journalCopy } from '@/templates/anjung-telang/data/copy';
import { posts, type Post } from '@/templates/anjung-telang/data/journal';
import { route } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { JsonLd, postSchema } from '@/templates/anjung-telang/lib/schema';
import { plainDate } from '@/templates/anjung-telang/lib/time';

export function JournalPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={journalCopy.title} intro={journalCopy.intro} lang={lang} />
      <ul className="at-shell pb-24">
        {posts.map((post) => (
          <li key={post.slug} className="at-rule border-t py-9 lg:py-12">
            <Link href={route(`/journal/${post.slug}`, lang)} className="group grid items-center gap-x-14 gap-y-5 md:grid-cols-[5fr_7fr]">
              <Pic name={post.image} lang={lang} alt="" className="aspect-[8/5] w-full object-cover" />
              <div>
                <p className="text-ink-soft">{plainDate(post.date, lang)}</p>
                <h2 className="mt-2 text-[clamp(1.7rem,3.2vw,2.7rem)] group-hover:text-secondary">{post.title[lang]}</h2>
                <p className="at-lead mt-3">{post.summary[lang]}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function PostPage({ post, lang }: { post: Post; lang: Lang }) {
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  return (
    <article>
      <div className="at-shell pb-10 pt-14 lg:pt-20">
        <Link href={route('/journal', lang)} className="at-link">
          {journalCopy.back[lang]}
        </Link>
        <h1 className="at-h1 mt-7 max-w-[13em]">{post.title[lang]}</h1>
        <p className="at-lead mt-5">{post.summary[lang]}</p>
        <p className="mt-5 text-ink-soft">
          {plainDate(post.date, lang)}. {journalCopy.sample[lang]}.
        </p>
      </div>
      <Pic name={post.image} lang={lang} priority className="max-h-[78vh] w-full object-cover" />
      <div className="at-shell py-14 lg:py-20">
        <div className="mx-auto max-w-[40rem] text-[1.15rem] leading-[1.75]">
          {post.body.map((block) =>
            block.kind === 'h' ? (
              <h2 key={block.text.en} className="mb-3 mt-11 text-[1.7rem]">
                {block.text[lang]}
              </h2>
            ) : (
              <p key={block.text.en} className="mt-5 first:mt-0">
                {block.text[lang]}
              </p>
            ),
          )}
        </div>
      </div>
      <div className="bg-canvas-deep">
        <Link href={route(`/journal/${next.slug}`, lang)} className="at-shell group grid items-center gap-x-10 gap-y-4 py-10 sm:grid-cols-[14rem_1fr]">
          <Pic name={next.image} lang={lang} alt="" className="aspect-[8/5] w-full object-cover" />
          <span>
            <span className="block font-semibold text-secondary">{journalCopy.next[lang]}</span>
            <span className="mt-1 block font-serif text-[1.7rem] font-bold leading-tight tracking-tight group-hover:text-secondary">{next.title[lang]}</span>
          </span>
        </Link>
      </div>
      <JsonLd data={postSchema(post, lang)} />
    </article>
  );
}
