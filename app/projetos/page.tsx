import type { Metadata } from "next";
import { ProjectCard } from "@/components/site/project-card";
import { getAllCases } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Cases e projetos de Lucas Larocca.",
};

export default function ProjetosPage() {
  const cases = getAllCases();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Projetos</h1>
        <p className="text-muted-foreground">
          Produtos em que trabalhei, da CNN Brasil a ferramentas open-source.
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
