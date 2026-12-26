import type { Metadata } from "next";
import "@/styles/global.css";
import { Scene } from "@/components/Scene";
import { PHASE_KEY, phaseFor } from "@/lib/phase";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Pranav Pant | AI & ML Engineer",
  description:
    "AI & ML Engineer building reliable NLP, retrieval, RAG, and multi-agent systems with production-minded engineering.",
  metadataBase: new URL("https://pranav-pant.vercel.app"),
  icons: {
    icon: "/images/headshot.jpeg",
  },
  openGraph: {
    title: "Pranav Pant | AI & ML Engineer",
    description:
      "Reliable AI systems across NLP, retrieval, agentic workflows, and production engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" data-phase="night" suppressHydrationWarning>
      <head>
        {/* Picks the look from the visitor's clock before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var phase = (${phaseFor.toString()})(new Date().getHours());
                try { phase = sessionStorage.getItem('${PHASE_KEY}') || phase; } catch (e) {}
                document.documentElement.dataset.phase = phase;
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans text-slate-200 antialiased">
        <Scene />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
