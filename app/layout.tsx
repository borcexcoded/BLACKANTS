import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlackAnts | Cleaner Cities, Stronger Communities",
  description:
    "BlackAnts equips local waste entrepreneurs with the tools, vehicles, and support to build cleaner communities across Ghana and Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('blackants-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){}})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
