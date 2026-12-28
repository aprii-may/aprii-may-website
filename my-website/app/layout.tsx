import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

// The name on the browser tab, and the text search engines show.
export const metadata: Metadata = {
  title: "April",
  description: "A mathematics & computer science student at UCLA",
};

// Loads the visitor's saved choices before the page appears, so it never flashes.
const loadSettings = `try {
  const settings = document.documentElement.dataset;
  settings.theme = localStorage.getItem("theme") || "light";
  settings.sound = localStorage.getItem("sound") || "on";
} catch {}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={openSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loadSettings }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
