import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { LanguageProvider } from "@/lib/lang-context";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Prince Albert Bilingual Preschool`,
    template: `%s | ${site.name}`
  },
  description:
    "A warm English-French bilingual preschool in Prince Albert, Saskatchewan for children ages 3-5."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
