import { getLLMText, source } from "@/lib/source";
import { i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<"/[lang]/llms-full.txt">) {
  const { lang } = await params;
  if (!(i18n.languages as string[]).includes(lang)) notFound();

  const scan = source.getPages(lang).map(getLLMText);
  const scanned = await Promise.all(scan);

  return new Response(scanned.join("\n\n"));
}

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}
