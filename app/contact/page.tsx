import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="portfolio-page">
      <div className="hero-shell">
        <Header />
        <HomeSectionReturn section="contact" />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
