import { useState, useEffect } from 'react';
import SideNav from './components/SideNav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

const SECTIONS = ['home', 'about', 'skills', 'projects', 'contact'];

function App() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observers = SECTIONS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: '-40% 0px -40% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <>
      <SideNav active={active} />
      <div className="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <footer>
          <p>© {new Date().getFullYear()} <span>Amita Dhainje</span>. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
