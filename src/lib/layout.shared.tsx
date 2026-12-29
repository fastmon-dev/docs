import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { Globe, LayoutDashboard } from "lucide-react";
import { Logo } from "@/components/logo";

export function baseOptions(_locale: string): BaseLayoutProps {
  return {
    i18n: true,
    nav: {
      title: (
        <span className="inline-flex items-center gap-2.5">
          <Logo className="h-[21px] w-auto" />
          <span className="text-[19px] leading-none font-semibold tracking-[-0.035em]">
            fastmon
          </span>
          <span className="chip">Docs</span>
        </span>
      ),
    },
    // Three-way theme switch. Fumadocs defaults to `light-dark`, which forces
    // an explicit choice; `light-dark-system` adds the option to follow the
    // operating system, which is what next-themes already defaults to.
    themeSwitch: { mode: "light-dark-system" },
    // Outbound links to the marketing site and the SPA. Rendered as icon
    // buttons in the sidebar footer row next to the theme switch.
    links: [
      {
        type: "icon",
        url: "https://fastmon.eu",
        text: "fastmon.eu",
        label: "fastmon.eu",
        icon: <Globe />,
      },
      {
        type: "icon",
        url: "https://app.fastmon.eu",
        text: "app.fastmon.eu",
        label: "Open fastmon app",
        icon: <LayoutDashboard />,
      },
    ],
    // GitHub link removed — repo is private.
  };
}
