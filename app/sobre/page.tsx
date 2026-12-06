import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { breadcrumbLd, buildMetadata, profilePageLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Sobre",
  description:
    "Lucas Larocca, desenvolvedor Full Stack na CNN Brasil. Experiência em Next.js, React, TypeScript, Node.js, PHP e WordPress VIP.",
  path: "/sobre/",
});

const experiencia = [
  {
    empresa: "CNN Brasil",
    cargo: "Desenvolvedor Full Stack",
    periodo: "desde set. 2024",
  },
  {
    empresa: "Agência Nambbu",
    cargo: "Desenvolvedor Web Front-end",
    periodo: "out. 2022 a set. 2024",
  },
  {
    empresa: "Namarka",
    cargo: "Desenvolvedor Front-end",
    periodo: "jan. 2021 a jul. 2022",
  },
];

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "PHP",
  "Tailwind CSS",
  "shadcn/ui",
  "WordPress VIP",
  "Headless CMS",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Git/GitHub",
  "CI/CD",
  "New Relic",
  "Postman",
];

const comoTrabalho = [
  "Produto de ponta a ponta: do front end em Next.js às APIs em Node.js e PHP.",
  "Performance primeiro: renderização estática, cache e Core Web Vitals sob alta concorrência.",
  "Acessibilidade desde o início: WCAG 2.1 AA e componentes reutilizáveis.",
];

export default function SobrePage() {
  return (
    <div className="flex flex-col gap-12">
      <JsonLd data={profilePageLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre/" },
        ])}
      />
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          Sobre Lucas Larocca
        </h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Sou <strong>Lucas Larocca</strong>, <strong>desenvolvedor Full Stack</strong>{" "}
          na CNN Brasil. Construo e mantenho produtos web de grande audiência de
          ponta a ponta, do front end em <strong>Next.js</strong> e{" "}
          <strong>React</strong> às APIs em <strong>Node.js</strong> e{" "}
          <strong>PHP</strong> e ao CMS <strong>WordPress VIP</strong>.
        </p>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Ajudei a modernizar a plataforma da CNN Brasil migrando o front end
          para Next.js e TypeScript, criei componentes do novo site e entreguei
          produtos como CNN Money, Stocks e Eleições 2026. Também construo e
          opero minha própria infraestrutura de produtividade com IA, com
          gateway de modelos, memória de longo prazo para agentes e um agente
          pessoal no Telegram.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Como trabalho</h2>
        <ul className="flex flex-col gap-2">
          {comoTrabalho.map((item) => (
            <li
              key={item}
              className="leading-relaxed text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
        <div>
          <Link href="/projetos/" className={cn(buttonVariants({ variant: "outline" }))}>
            Ver projetos
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Experiência</h2>
        <div className="flex flex-col gap-4">
          {experiencia.map((item) => (
            <div key={item.empresa} className="flex flex-col">
              <div className="font-medium">{item.empresa}</div>
              <div className="text-sm text-muted-foreground">
                {item.cargo} · {item.periodo}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Principais competências
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Currículo</h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Image
            src="/cv/resume-qr.svg"
            alt="QR code para o currículo"
            width={140}
            height={140}
            className="rounded-md border border-border bg-white p-2"
          />
          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">
              Abra o currículo completo no Reactive Resume.
            </p>
            <Link href={site.links.cv} className={cn(buttonVariants())}>
              Ver currículo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
