import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ibraheemolasupo.com"),
  alternates: { canonical: "./" },
  openGraph: { siteName: "Ibraheem Olasupo", type: "website" },
  title: "Ibraheem Olasupo · Product designer",
  description: "I design and build products for AI and SaaS teams, from the problem to a working demo.",
};

const themeScript = `try{if(localStorage.getItem('io-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
