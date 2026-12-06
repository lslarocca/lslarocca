import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex gap-4">
          <Link href={site.links.cv} className="hover:text-foreground">
            Currículo
          </Link>
          <Link href={site.links.linkedin} className="hover:text-foreground">
            LinkedIn
          </Link>
          <Link href={site.links.github} className="hover:text-foreground">
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
