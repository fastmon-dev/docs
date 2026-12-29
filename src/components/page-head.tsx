import type { ReactNode } from "react";

const SECTION: Record<string, Record<string, string>> = {
  docs: { en: "Documentation", de: "Dokumentation" },
  api: { en: "API Reference", de: "API Reference" },
  changelog: { en: "Changelog", de: "Changelog" },
};

/**
 * The head of every page: the steel surface from fastmon.eu in its compact
 * reading form, with the section as kicker, the title, the description and
 * the page actions (passed as children).
 */
export function PageHead({
  section,
  lang,
  title,
  description,
  children,
}: {
  section: keyof typeof SECTION;
  lang: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-head grain">
      <p className="page-head-kicker">{SECTION[section][lang] ?? SECTION[section].en}</p>
      <h1>{title}</h1>
      {description && <p className="page-head-lead">{description}</p>}
      {children && <div className="page-head-actions">{children}</div>}
    </header>
  );
}
