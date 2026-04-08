/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BeautySection from "./components/BeautySection";
import { useTranslation } from "react-i18next";

export default function App() {
  const { t } = useTranslation();

  return (
    <main className="relative w-full bg-background selection:bg-white/20">
      {/* Sticky Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Section 1: YouTube Video Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <iframe
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 object-cover"
            src="https://www.youtube.com/embed/E27ET_lINRo?autoplay=1&mute=1&loop=1&playlist=E27ET_lINRo&controls=0&showinfo=0&autohide=1&modestbranding=1&rel=0&playsinline=1&enablejsapi=1"
            title="Background Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          {/* Dark overlay to ensure text readability and hide YouTube UI elements */}
          <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 flex h-full items-center justify-center">
          <Hero />
        </div>
      </section>

      {/* Section 2: Beauty Image Section */}
      <BeautySection />
      
      {/* Footer / Bottom Spacer */}
      <footer className="py-20 text-center text-muted-foreground text-xs tracking-widest uppercase">
        {t('footer')}
      </footer>
    </main>
  );
}
