import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ElevatorIntro from './components/ElevatorIntro';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import SmartSolutions from './components/SmartSolutions';
import WhyUs from './components/WhyUs';
import Social from './components/Social';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function shouldShowIntro() {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (sessionStorage.getItem('royalIntroSeen') === '1') return false;
  } catch (e) {
    /* ignore */
  }
  return true;
}

export default function App() {
  const [showIntro] = useState(shouldShowIntro);
  const [introDone, setIntroDone] = useState(() => !showIntro);
  const [ready, setReady] = useState(() => !showIntro);

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 52,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      });

      gsap.to('.about-photo-main img', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-media',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const handleIntroComplete = () => {
    setIntroDone(true);
    setReady(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <>
      {showIntro && !introDone && <ElevatorIntro onComplete={handleIntroComplete} />}

      <div className="scroll-progress" aria-hidden="true" />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero ready={ready} />
        <About />
        <Services />
        <SmartSolutions />
        <WhyUs />
        <Social />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
