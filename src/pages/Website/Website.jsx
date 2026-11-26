import './Website.css';
import { useEffect } from 'react';
import { Header } from './Header/Header';
import { Hero } from './Hero/Hero';
import { Features } from './Features/Features';
import { ForTeachers } from './ForTeachers/ForTeachers';
import { Pricing } from './Pricing/Pricing';
import { About } from './About/About';
import { Contact } from './Contact/Contact';
import { Footer } from './Footer/Footer';

function jump(id) {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior });
}

export function Website({ initialSection }) {
  useEffect(() => {
    if (!initialSection) return;
    const frame = requestAnimationFrame(() => jump(initialSection));
    return () => cancelAnimationFrame(frame);
  }, [initialSection]);

  return <>
    <Header jump={jump} />
    <main>
      <Hero jump={jump} />
      <Features />
      <ForTeachers />
      <Pricing jump={jump} />
      <About />
      <Contact />
    </main>
    <Footer jump={jump} />
  </>;
}
