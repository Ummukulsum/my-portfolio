import { useState, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import './styles/globals.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import LendisiCaseStudy from './components/LendisiCaseStudy';

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <main>
              <Hero />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </main>
            <footer className="footer">
              <div className="container footer-inner">
                <span className="footer-copy mono">© 2025 Ummukulsum — All rights reserved</span>
                <span className="footer-line">Crafted with care in Kuala Lumpur</span>
              </div>
            </footer>
          </>
        }
      />
      <Route path="/projects/lendisi" element={<LendisiCaseStudy />} />
    </Routes>
  );
}
