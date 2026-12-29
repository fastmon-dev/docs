import { pageMetadata, source } from "@/lib/source";
import { DocsBody, DocsPage } from "fumadocs-ui/layouts/docs/page";
import { PageActions } from "@/components/page-actions";
import { PageHead } from "@/components/page-head";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import type { Metadata } from "next";
import { createRelativeLink } from "fumadocs-ui/mdx";

export default async function Page(props: PageProps<"/[lang]/changelog">) {
  const params = await props.params;
  const page = source.getPage(["changelog"], params.lang);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <PageHead
        section="changelog"
        lang={params.lang}
        title={page.data.title}
        description={page.data.description}
      >
        <PageActions page={page} lang={params.lang} />
      </PageHead>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateMetadata(props: PageProps<"/[lang]/changelog">): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(["changelog"], params.lang);
  if (!page) notFound();

  return pageMetadata(page);
}
