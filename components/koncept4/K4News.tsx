import Image from "next/image";
import Link from "next/link";

import { getRecentBlogs } from "@/content/blog-data";
import { route } from "@/content/routes";
import K4Reveal from "./K4Reveal";
import { K4_FOCUS, K4ArrowLink, K4Label } from "./K4Ui";

/** "2025-10-18" → "18. 10. 2025." */
function formatDateHr(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${Number(day)}. ${Number(month)}. ${year}.`;
}

/** Novosti: strogi grid 16/10 fotografija, caps naslovi, datumi desno, podcrtani linkovi. */
export default function K4News() {
  const posts = getRecentBlogs(3);

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
      <div className="mb-10 flex items-baseline justify-between gap-6">
        <K4Label>Novosti</K4Label>
        <K4ArrowLink href={route("blog")} className="text-[13px] tracking-[0.08em] text-[#121212]">
          Sve novosti
        </K4ArrowLink>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
        {posts.map((post, index) => (
          <article key={post.slug}>
            <Link
              href={`${route("blog")}/${post.slug}`}
              className={`group block ${K4_FOCUS}`}
            >
              <K4Reveal className="relative aspect-[16/10] overflow-hidden" delay={index * 0.1}>
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  placeholder="blur"
                />
              </K4Reveal>
              <div className="mt-5 flex items-start justify-between gap-4">
                <h3 className="text-xl font-medium uppercase leading-tight tracking-tight text-[#121212] transition-colors group-hover:text-[#8A7262] md:text-2xl">
                  {post.title}
                </h3>
                <time
                  dateTime={post.date}
                  className="shrink-0 pt-1 text-[12px] tracking-[0.08em] text-[#121212]/60"
                >
                  {formatDateHr(post.date)}
                </time>
              </div>
            </Link>
            <div className="mt-4">
              <K4ArrowLink
                href={`${route("blog")}/${post.slug}`}
                className="text-[12px] tracking-[0.08em] text-[#121212]"
              >
                Pročitaj više
              </K4ArrowLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
