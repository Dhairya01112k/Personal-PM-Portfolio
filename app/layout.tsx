import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhairya Mahajan — Associate Product Manager",
  description:
    "Associate Product Manager building APIs, B2B SaaS and payments for battery-swapping fleets, plus AI prototypes.",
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
