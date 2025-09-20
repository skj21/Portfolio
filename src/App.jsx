import About from "./components/About/About";
import Nav from "./components/Nav/Nav";
import Home from "./components/Home/Home";
import Skills from "./components/Skills/Skills"
import Project from "./components/Projects/Project";
import Contact from "./components/Contact/Contact"
import "./App.css";
function App() {
  return (
    <>
    <Nav />
       <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Project />
      </section>
      <section id="contact">
       <Contact/>
      </section>

    </>
  );
}

export default App;
