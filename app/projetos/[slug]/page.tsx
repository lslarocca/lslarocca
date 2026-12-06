import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx-components";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { getAllCases, getCaseBySlug } from "@/lib/content";
import { breadcrumbLd, buildMetadata, caseLd } from "@/lib/seo";

export function generateStaticParams() {
  return getAllCases().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return {};
  return buildMetadata({
    title: item.title,
    description: item.summary,
    path: `/projetos/${item.slug}/`,
  });
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();
  const related = getAllCases()
    .filter((other) => other.slug !== item.slug)
    .slice(0, 2);

  return (
    <article className="flex flex-col gap-6">
      <JsonLd
        data={breadcrumbLd([
          { name: "Início", path: "/" },
          { name: "Projetos", path: "/projetos/" },
          { name: item.title, path: `/projetos/${item.slug}/` },
        ])}
      />
      <JsonLd data={caseLd(item)} />
      <div className="flex flex-col gap-3">
        <Link
          href="/projetos/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Projetos
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {item.period ? (
            <span className="text-sm text-muted-foreground">{item.period}</span>
          ) : null}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">{item.title}</h1>
        <p className="max-w-2xl text-muted-foreground">{item.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
        {(item.links.live || item.links.repo) && (
          <div className="flex gap-4 text-sm">
            {item.links.live ? (
              <a
                href={item.links.live}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Ver ao vivo
              </a>
            ) : null}
            {item.links.repo ? (
              <a
                href={item.links.repo}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Repositório
              </a>
            ) : null}
          </div>
        )}
      </div>

      {item.metrics.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-3">
          {item.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-border p-4"
            >
              <div className="text-2xl font-semibold">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="max-w-none">
        <MDXRemote source={item.content} components={mdxComponents} />
      </div>

      {related.length > 0 && (
        <section className="flex flex-col gap-3 border-t border-border pt-6">
          <h2 className="text-xl font-semibold tracking-tight">
            Outros projetos
          </h2>
          <ul className="flex flex-col gap-3">
            {related.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/projetos/${other.slug}/`}
                  className="font-medium underline underline-offset-4"
                >
                  {other.title}
                </Link>
                <p className="text-sm text-muted-foreground">{other.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
