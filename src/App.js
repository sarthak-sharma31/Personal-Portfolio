import './App.css';
import About from './components/About';
import Experience from './components/EXPERIENCE';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Socials from './components/Socials';

function App() {
  return (
    <>
      <Navbar />
      <section id="about">
        <About />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="experience">
        <Experience />
      </section>
      <section id="socials">
        <Socials />
      </section>
      <Footer />
    </>
  );
}

export default App;