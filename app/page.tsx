import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/site/project-card";
import { getFeaturedCases } from "@/lib/content";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedCases();

  return (
    <div className="flex flex-col gap-14">
      <section className="flex flex-col gap-5">
        <p className="text-sm font-medium text-muted-foreground">
          Desenvolvedor Full Stack · CNN Brasil
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Construo produtos web rápidos e escaláveis para grande audiência.
        </h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          {site.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/projetos/" className={cn(buttonVariants({ size: "lg" }))}>
            Ver projetos
          </Link>
          <Link
            href={site.links.cv}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Currículo
          </Link>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="flex flex-col gap-5">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Destaques</h2>
            <Link
              href="/projetos/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Ver todos
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((item) => (
              <ProjectCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
