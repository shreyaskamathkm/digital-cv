import { useEffect } from 'react';
import { initializeAnalytics, trackPageView } from './utils/analytics';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Toolkit from './components/Toolkit';
import Research from './components/Research';
import Background from './components/Background';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    initializeAnalytics();
    trackPageView(window.location.pathname);
  }, []);

  return (
    <>
      <a className="skip-link" href="#experience">
        Skip to experience
      </a>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Toolkit />
        <Research />
        <Background />
        <Contact />
      </main>
    </>
  );
}

export default App;
