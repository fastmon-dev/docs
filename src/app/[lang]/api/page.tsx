import { getPageMarkdownUrl, pageMetadata, source } from "@/lib/source";
import {
  DocsBody,
  DocsPage,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { PageHead } from "@/components/page-head";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import type { Metadata } from "next";
import { createRelativeLink } from "fumadocs-ui/mdx";

export default async function Page(props: PageProps<"/[lang]/api">) {
  const params = await props.params;
  const page = source.getPage(["api"], params.lang);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <PageHead
        section="api"
        lang={params.lang}
        title={page.data.title}
        description={page.data.description}
      >
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} />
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

export async function generateMetadata(props: PageProps<"/[lang]/api">): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(["api"], params.lang);
  if (!page) notFound();

  return pageMetadata(page);
}
