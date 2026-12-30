import About from './components/About';
import Contact from './components/Contact';
import EducationTools from './components/EducationTools';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div className="page-backdrop" aria-hidden="true" />

      <div className="relative z-10">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--accent-ink)] focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:font-bold focus:text-[var(--bg)]"
        >
          Skip to content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <EducationTools />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}
