import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/site/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getFeaturedCases } from "@/lib/content";
import { faqLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const servicos = [
  {
    titulo: "Front end",
    texto:
      "Interfaces em Next.js, React, TypeScript e Tailwind CSS, com componentes acessíveis e foco em Core Web Vitals.",
  },
  {
    titulo: "APIs e back end",
    texto:
      "APIs REST em Node.js e PHP, integrações com CMS WordPress VIP e bancos PostgreSQL e MySQL.",
  },
  {
    titulo: "Performance e acessibilidade",
    texto:
      "Renderização estática, cache e otimização para alta concorrência, com acessibilidade WCAG 2.1 AA.",
  },
];

const faq = [
  {
    question: "Quem é Lucas Larocca?",
    answer:
      "Lucas Larocca é desenvolvedor Full Stack na CNN Brasil, com experiência em Next.js, React, TypeScript, Node.js e PHP para produtos de grande audiência.",
  },
  {
    question: "Qual é a stack principal de Lucas Larocca?",
    answer:
      "A stack principal inclui Next.js, React, TypeScript, Tailwind CSS, Node.js, PHP, WordPress VIP, PostgreSQL e MySQL.",
  },
  {
    question: "Onde Lucas Larocca trabalha?",
    answer:
      "Lucas Larocca trabalha na CNN Brasil desde setembro de 2024, em São Paulo, no desenvolvimento de produtos web como CNN Money, Stocks e Eleições 2026.",
  },
  {
    question: "Como entrar em contato com Lucas Larocca?",
    answer:
      "O contato pode ser feito pelo LinkedIn, GitHub e currículo online, com links no rodapé de todas as páginas e na página de contato.",
  },
];

export default function HomePage() {
  const featured = getFeaturedCases();

  return (
    <div className="flex flex-col gap-14">
      <JsonLd data={faqLd(faq)} />

      <section className="flex flex-col gap-5">
        <p className="text-sm font-medium text-muted-foreground">
          Desenvolvedor Full Stack · CNN Brasil
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Lucas Larocca, desenvolvedor Full Stack na CNN Brasil
        </h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Sou <strong>Lucas Larocca</strong>, <strong>desenvolvedor Full Stack</strong> na
          CNN Brasil. Construo produtos web rápidos e escaláveis para grande
          audiência, do front end em <strong>Next.js</strong> e{" "}
          <strong>React</strong> às APIs em <strong>Node.js</strong> e{" "}
          <strong>PHP</strong> e ao CMS <strong>WordPress VIP</strong>.
        </p>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Ajudei a modernizar a plataforma da CNN Brasil migrando o front end
          para Next.js e TypeScript, criei componentes do novo site e entreguei
          produtos como CNN Money, Stocks e Eleições 2026. Trabalho com
          performance sob alta concorrência e acessibilidade WCAG 2.1 AA.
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

      <section className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold tracking-tight">O que faço</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {servicos.map((servico) => (
            <div
              key={servico.titulo}
              className="rounded-lg border border-border p-5"
            >
              <h3 className="mb-2 font-medium">{servico.titulo}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {servico.texto}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold tracking-tight">
          Perguntas frequentes
        </h2>
        <div className="flex flex-col gap-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="rounded-lg border border-border p-4"
            >
              <summary className="cursor-pointer font-medium">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
