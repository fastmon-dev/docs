import { getLLMText, source } from "@/lib/source";
import { i18n } from "@/lib/i18n";

export const revalidate = false;

// Default language only. Without a language `getPages()` returns every locale.
// Other languages: /[lang]/llms-full.txt
export async function GET() {
  const scan = source.getPages(i18n.defaultLanguage).map(getLLMText);
  const scanned = await Promise.all(scan);

  return new Response(scanned.join("\n\n"));
}
