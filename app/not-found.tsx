import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="max-w-sm text-muted-foreground">
        A página que você procura não existe ou foi movida.
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
        Voltar ao início
      </Link>
    </div>
  );
}
