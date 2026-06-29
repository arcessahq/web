import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/cta-section";
import { Container, Heading, SectionLabel } from "@/components/ui";
import { posts, featuredPosts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering analytics, AI adoption, DORA/SPACE/CORE 4 metrics, and how to measure what matters in the AI era.",
};

function PostRow({ slug, title, date }: { slug: string; title: string; date: string }) {
  return (
    <li className="group border-b border-grey/10">
      <Link
        href={`/blog/${slug}`}
        className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <span className="text-[17px] text-heading transition-colors group-hover:text-brand">
          {title}
        </span>
        {date && (
          <span className="shrink-0 text-sm text-grey">{date}</span>
        )}
      </Link>
    </li>
  );
}

export default function BlogPage() {
  return (
    <>
      <section className="py-20">
        <Container className="max-w-3xl">
          <Heading as="h1" className="text-5xl sm:text-6xl">
            Blog
          </Heading>

          <div className="mt-12">
            <SectionLabel>Featured</SectionLabel>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {featuredPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group rounded-2xl border border-grey/15 bg-bg-soft p-6 transition-colors hover:border-grey/30"
                >
                  <p className="text-xs text-grey">{p.date}</p>
                  <p className="mt-2 text-lg font-medium text-heading group-hover:text-brand">
                    {p.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <SectionLabel>All Posts</SectionLabel>
            <ul className="mt-4">
              {posts.map((p) => (
                <PostRow key={p.slug} {...p} />
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
