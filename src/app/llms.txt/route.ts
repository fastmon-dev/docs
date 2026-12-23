import { source } from "@/lib/source";
import { i18n } from "@/lib/i18n";
import { llms } from "fumadocs-core/source";

export const revalidate = false;

// Default language only. Without a language the index lists every locale.
// Other languages: /[lang]/llms.txt
export async function GET() {
  return new Response(await llms(source).index(i18n.defaultLanguage));
}
