import React from "react";
import useLenis from "../hooks/useLenis";
import Navbar from "../components/site/Navbar";
import Hero from "../components/site/Hero";
import MarqueeStrip from "../components/site/MarqueeStrip";
import About from "../components/site/About";
import Discography from "../components/site/Discography";
import Videos from "../components/site/Videos";
import Tour from "../components/site/Tour";
import Gallery from "../components/site/Gallery";
import Merch from "../components/site/Merch";
import Contact from "../components/site/Contact";
import Footer from "../components/site/Footer";
import NewsletterModal from "../components/site/NewsletterModal";
import CookieBanner from "../components/site/CookieBanner";

export default function Home() {
  useLenis();
  return (
    <main data-testid="home-page" className="bg-[#050505] text-white relative">
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Discography />
      <MarqueeStrip reverse />
      <Videos />
      <Tour />
      <Gallery />
      <Merch />
      <Contact />
      <Footer />
      <NewsletterModal />
      <CookieBanner />
    </main>
  );
}
