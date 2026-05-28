import { useEffect } from 'react';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Outcomes from './components/Outcomes';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import MiniAudit from './components/MiniAudit';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Activate animation mode only if IntersectionObserver is available
    // and the user hasn't requested reduced motion
    try {
      if (
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
        'IntersectionObserver' in window
      ) {
        document.documentElement.classList.add('js-anim');
      }
    } catch (e) {}

    // Scroll reveal observer
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            const sibs = el.parentElement
              ? el.parentElement.querySelectorAll(':scope > .reveal')
              : [];
            let delay = 0;
            sibs.forEach((s, i) => {
              if (s === el) delay = i * 70;
            });
            setTimeout(() => el.classList.add('in'), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => io.observe(el));

    // Failsafe: show all after 2s in case observer doesn't fire
    const fallback = setTimeout(() => {
      els.forEach((el) => el.classList.add('in'));
    }, 2000);

    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <Services />
        <WhyUs />
        <Outcomes />
        <Pricing />
        <Testimonials />
        <MiniAudit />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
