import Header from "@/components/Header";
import HomeSectionReturn from "@/components/HomeSectionReturn";
import Footer from "@/components/Footer";
import CreativeWork from "@/components/CreativeWork";

export default function CreationsPage() {
  return (
    <main className="portfolio-page">
      <div className="hero-shell">
        <Header />
        <HomeSectionReturn section="creations" />
        <CreativeWork mode="page" />
        <Footer />
      </div>
    </main>
  );
}
