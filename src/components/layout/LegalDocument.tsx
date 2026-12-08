import type { ReactNode } from "react";

export interface LegalSectionData {
  /** Anchor id, e.g. "information-we-collect". */
  id: string;
  /** Section heading (number is added automatically). */
  title: string;
  content: ReactNode;
}

interface LegalDocumentProps {
  /** Optional introduction shown above the numbered sections. */
  intro?: ReactNode;
  sections: LegalSectionData[];
}

const Contents = ({ sections }: { sections: LegalSectionData[] }) => (
  <ol className="space-y-1.5 border-l border-border pl-4 font-body text-sm">
    {sections.map((s, i) => (
      <li key={s.id}>
        <a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-primary">
          {i + 1}. {s.title}
        </a>
      </li>
    ))}
  </ol>
);

const headingClass = "font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground";

/**
 * Clean, document-style layout for legal pages: a table of contents
 * (sticky sidebar on large screens, collapsed on small ones) and numbered H2 sections.
 */
const LegalDocument = ({ intro, sections }: LegalDocumentProps) => (
  <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
    <details className="rounded-xl border border-border bg-card px-4 py-3 lg:hidden">
      <summary className={`${headingClass} cursor-pointer`}>On this page</summary>
      <div className="mt-3">
        <Contents sections={sections} />
      </div>
    </details>

    <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
      <p className={`${headingClass} mb-3`}>On this page</p>
      <Contents sections={sections} />
    </nav>

    <article className="doc-content min-w-0">
      {intro && <div className="mb-8">{intro}</div>}
      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-border pt-6 pb-1 first:border-t-0 first:pt-0">
          <h2>
            <span className="mr-2 text-primary">{i + 1}.</span>
            {s.title}
          </h2>
          {s.content}
        </section>
      ))}
    </article>
  </div>
);

export default LegalDocument;
