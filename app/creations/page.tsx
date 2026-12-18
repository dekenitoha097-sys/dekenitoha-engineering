import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CreativeWork from "@/components/CreativeWork";

export default function CreationsPage() {
  return (
    <main className="portfolio-page">
      <div className="hero-shell">
        <Header />
        <CreativeWork mode="page" />
        <Footer />
      </div>
    </main>
  );
}
