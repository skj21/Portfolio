import About from "./components/About/About";
import Nav from "./components/Nav/Nav";
import Home from "./components/Home/Home";
import Skills from "./components/Skills/Skills"
import Project from "./components/Projects/Project";
import Footer from "./components/Footer/Footer";
import Contact from "./components/Contact/Contact"
import "./App.css";
import Planet from "./components/Backgound/Planet";
import Stars from "./components/Backgound/Stars";
function App() {
  return (
    <>
    <Stars/>
    <Planet/>
    <Nav />
       <section id="home"> <Home /> </section>
      <section id="about"><About /></section>
      <section id="skills"><Skills /></section>
      <section id="projects"><Project /></section>
      <section id="contact"><Contact/> </section>
      <Footer/>
      

    </>
  );
}

export default App;
