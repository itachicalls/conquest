import { Bebas_Neue, Syne } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: `${SITE.name} | ${SITE.tagline}`,
  description: SITE.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebas.variable} ${syne.variable}`}>
      <body className="bg-void pb-14 antialiased lg:pb-0">{children}</body>
    </html>
  );
}
