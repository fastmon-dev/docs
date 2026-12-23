import { source } from "@/lib/source";
import { i18n } from "@/lib/i18n";
import { llms } from "fumadocs-core/source";
import { notFound } from "next/navigation";

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<"/[lang]/llms.txt">) {
  const { lang } = await params;
  if (!(i18n.languages as string[]).includes(lang)) notFound();

  return new Response(await llms(source).index(lang));
}

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}
