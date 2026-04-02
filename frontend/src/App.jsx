import React from 'react';
import useApi from './hooks/useApi';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { data: about, loading, error } = useApi('/api/about');

  return (
    <>
      <Navbar name={about?.name} />

      <main>
        <Hero about={about} />
        <About about={about} />
        <Skills />
        <Projects />
        <Resume resumeUrl={about?.resumeUrl} />
        <Contact email={about?.email} />
      </main>

      <Footer about={about} />
    </>
  );
}

export default App;
