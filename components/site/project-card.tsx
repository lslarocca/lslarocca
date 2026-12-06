import Link from "next/link";
import type { CaseEntry } from "@/lib/schema";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const typeLabel: Record<string, string> = {
  case: "Case",
  projeto: "Projeto",
  "open-source": "Open-source",
  artigo: "Artigo",
};

export function ProjectCard({ item }: { item: CaseEntry }) {
  return (
    <Link href={`/projetos/${item.slug}/`} className="group block">
      <Card className="h-full transition-colors group-hover:border-foreground/30">
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <Badge variant="secondary">{typeLabel[item.type] ?? item.type}</Badge>
            {item.period ? (
              <span className="text-xs text-muted-foreground">{item.period}</span>
            ) : null}
          </div>
          <CardTitle>{item.title}</CardTitle>
          <CardDescription>{item.summary}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <Badge key={tech} variant="outline">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
