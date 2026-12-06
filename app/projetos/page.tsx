import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/site/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllCases } from "@/lib/content";
import { breadcrumbLd, buildMetadata, itemListLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projetos",
  description:
    "Cases e projetos de Lucas Larocca em Next.js, React, TypeScript e Node.js.",
  path: "/projetos/",
});

export default function ProjetosPage() {
  const cases = getAllCases();

  return (
    <div className="flex flex-col gap-6">
      <JsonLd
        data={breadcrumbLd([
          { name: "Início", path: "/" },
          { name: "Projetos", path: "/projetos/" },
        ])}
      />
      <JsonLd
        data={itemListLd(
          cases.map((item) => ({
            name: item.title,
            path: `/projetos/${item.slug}/`,
          })),
        )}
      />
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">Projetos</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Cases e projetos de <strong>Lucas Larocca</strong> em{" "}
          <strong>Next.js</strong>, <strong>React</strong>,{" "}
          <strong>TypeScript</strong> e <strong>Node.js</strong>. Cada página
          detalha o contexto, o que foi feito e as decisões técnicas dos
          produtos em que trabalhei, da CNN Brasil a ferramentas open-source.
        </p>
        <p className="text-sm text-muted-foreground">
          Para o perfil completo e o currículo, veja{" "}
          <Link href="/sobre/" className="underline underline-offset-4">
            sobre Lucas Larocca
          </Link>
          .
        </p>
      </header>

      {cases.length === 0 ? (
        <p className="text-muted-foreground">Nenhum projeto publicado ainda.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {cases.map((item) => (
            <ProjectCard key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
