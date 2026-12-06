import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NavLink } from "@/components/site/nav-link";

const nav = [
  { href: "/", label: "Início" },
  { href: "/projetos/", label: "Projetos" },
  { href: "/sobre/", label: "Sobre" },
  { href: "/contato/", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-3">
        <Link
          href="/"
          className="rounded-md px-1 font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Lucas Larocca
        </Link>
        <nav aria-label="Navegação principal" className="flex items-center gap-1">
          {nav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
