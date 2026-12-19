import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactSection } from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contato",
  description: "Conte um pouco sobre o seu desafio. A gente encontra o caminho junto.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contato | Leevelop",
    description: "Conte um pouco sobre o seu desafio. A gente encontra o caminho junto.",
    url: "/contact",
    locale: "pt_BR",
    type: "website",
    siteName: "Leevelop",
  },
};

export default function ContactPage() {
  return (
    <>
      <a className="skipLink" href="#main-content">Pular para o conteúdo</a>
      <Header />
      <main id="main-content">
        <ContactHero />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
