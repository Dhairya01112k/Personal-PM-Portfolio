import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alex Verma — PM & AI Builder",
  description:
    "Product Manager and AI builder crafting products that ship. Roadmaps, experiments, and AI systems in production.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-50">{children}</body>
    </html>
  );
}
