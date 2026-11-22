import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Infrastructure } from './components/sections/Infrastructure';
import { Marquee } from './components/sections/Marquee';
import { Projects } from './components/projects/Projects';
import { TechStack } from './components/sections/TechStack';
import { useReveal } from './hooks/animation/useReveal';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();
  useReveal();

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden" aria-hidden="true">
        <div className="bg-grid" />
        <div className="blob blob-a" />
        <div className="blob blob-b" />
      </div>

      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header theme={theme} onToggleTheme={toggle} />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Projects />
        <Infrastructure />
        <TechStack />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}