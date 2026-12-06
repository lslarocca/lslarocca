import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com Lucas Larocca.",
};

export default function ContatoPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Contato</h1>
        <p className="text-muted-foreground">
          Aberto a conversas sobre vagas, colaborações e dúvidas técnicas.
        </p>
      </header>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
        <div className="flex flex-col gap-3 text-sm">
          <Link href={site.links.linkedin} className="underline underline-offset-4">
            LinkedIn
          </Link>
          <Link href={site.links.github} className="underline underline-offset-4">
            GitHub
          </Link>
          <Link href={site.links.cv} className="underline underline-offset-4">
            Currículo
          </Link>
        </div>

        <div className="flex flex-col items-start gap-2">
          <Image
            src="/cv/resume-qr.svg"
            alt="QR code para o currículo"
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
