import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { PdfStage } from "@/components/pdf-stage";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sutra — Class 11 and 12 PCMB" },
      { name: "description", content: "Read Class 11 and 12 Physics, Chemistry, Mathematics and Biology. PDFs open as HTML pages, diagrams included, with no download." },
      { name: "theme-color", content: "#f4f0e6" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-paper text-ink font-serif antialiased">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <PdfStage />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
