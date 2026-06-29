import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/cta-section";
import { Container, Heading } from "@/components/ui";
import { Prose } from "@/components/prose";
import { posts, getPost } from "@/content/posts";
import { getPostBody } from "@/content/post-bodies";
import { DOCS_URL } from "@/lib/links";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const body = getPostBody(slug);

  return (
    <>
      <article className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="text-sm text-grey transition-colors hover:text-heading"
          >
            ← All posts
          </Link>

          <header className="mt-6">
            <Heading as="h1" className="text-4xl sm:text-5xl">
              {post.title}
            </Heading>
            <p className="mt-4 text-sm text-grey">
              {body?.author ? `By ${body.author}` : "Arcessa"}
              {post.date ? ` · ${post.date}` : ""}
            </p>
          </header>

          <div className="mt-10">
            {body ? (
              <Prose markdown={body.markdown} />
            ) : (
              <div className="rounded-2xl border border-grey/15 bg-bg-soft p-8 text-grey-dark">
                <p>This article is coming soon.</p>
                <a
                  href={DOCS_URL}
                  target="_blank"
                  rel="noopener"
                  className="mt-3 inline-block text-brand underline underline-offset-2"
                >
                  Read the docs in the meantime →
                </a>
              </div>
            )}
          </div>
        </Container>
      </article>
      <CTASection />
    </>
  );
}
