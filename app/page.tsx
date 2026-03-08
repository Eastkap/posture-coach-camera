import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import PostureApp from "@/components/PostureApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <HeroSection />
      <FeaturesGrid />
      <PostureApp />
      <Footer />
    </main>
  );
}
