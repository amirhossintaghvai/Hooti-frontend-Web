import Footer from "@/layouts/Footer";
import Navbar from "@/layouts/Navbar/Navbar";
import ChatBox from "@/ui/ChatBox";
import FAQ from "@/ui/home/FAQ";
import Features from "@/ui/home/Features";
import HeroSection from "@/ui/home/HeroSection";
import LatestBlogs from "@/ui/home/LatestBlogs";

export default function Homepage() {
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container max-w-4xl mx-auto px-4 py-16">
          <HeroSection />
          <Features />
          <LatestBlogs />
          <FAQ />
        </main>

        <Footer />
      </div>
      <ChatBox />
    </>
  );
}
