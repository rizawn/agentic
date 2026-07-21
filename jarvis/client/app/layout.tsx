import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JARVIS — Agent Control Room",
  description: "Local-first dashboard for monitoring, controlling, and managing coding agents like Claude Code and Codex.",
  keywords: ["JARVIS", "agent", "control room", "Claude Code", "Codex", "dashboard"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
