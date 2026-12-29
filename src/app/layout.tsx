import "./global.css";

export const metadata = {
  metadataBase: new URL("https://docs.fastmon.eu"),
  title: "fastmon Docs",
  description:
    "Documentation for fastmon: monitoring and analytics for online shops, built and hosted in Germany.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#97abbf" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0f11" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/geist/geist-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script defer src="https://fastmon.site/s/fc895c8a1fc496726ea3f572186d1cd4.js" />
      </head>
      <body className="flex flex-col min-h-screen">{children}</body>
    </html>
  );
}
