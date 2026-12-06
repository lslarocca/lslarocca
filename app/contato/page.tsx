import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd, buildMetadata, contactPageLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contato",
  description:
    "Contato de Lucas Larocca, desenvolvedor Full Stack na CNN Brasil, para vagas, colaborações e dúvidas técnicas.",
  path: "/contato/",
});

const assuntos = [
  "Vagas e oportunidades em desenvolvimento Full Stack.",
  "Colaborações em projetos de front end web e APIs.",
  "Dúvidas técnicas sobre Next.js, React, TypeScript e WordPress.",
];

export default function ContatoPage() {
  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={contactPageLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato/" },
        ])}
      />
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Fale com Lucas Larocca
        </h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Aberto a conversas sobre vagas, colaborações e dúvidas técnicas.
          Respondo pelo <strong>LinkedIn</strong> ou pelo e-mail.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Assuntos</h2>
        <ul className="flex flex-col gap-1.5">
          {assuntos.map((item) => (
            <li key={item} className="text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
        <div className="flex flex-col gap-3 text-sm">
          <a
            href={`mailto:${site.email}`}
            className="underline underline-offset-4"
          >
            {site.email}
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            LinkedIn
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            GitHub
          </a>
          <a
            href={site.links.cv}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            Currículo
          </a>
        </div>

        <div className="flex flex-col items-start gap-2">
          <Image
            src="/cv/resume-qr.svg"
            alt="QR code para o currículo de Lucas Larocca"
            width={140}
            height={140}
            className="rounded-md border border-border bg-white p-2"
          />
          <span className="text-xs text-muted-foreground">
            Escaneie para abrir o currículo.
          </span>
        </div>
      </div>
    </div>
  );
}
