import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-8 mb-3 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-6 mb-2 text-xl font-semibold tracking-tight" {...props} />
  ),
  p: (props) => (
    <p className="mb-4 leading-relaxed text-muted-foreground" {...props} />
  ),
  a: (props) => (
    <a
      className="text-foreground underline underline-offset-4"
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="mb-4 list-disc space-y-1 pl-5" {...props} />
  ),
  li: (props) => (
    <li className="leading-relaxed text-muted-foreground" {...props} />
  ),
  code: (props) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 text-sm text-foreground"
      {...props}
    />
  ),
};
