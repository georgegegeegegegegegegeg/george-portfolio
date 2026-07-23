import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Skills from "../components/home/Skills";
import Projects from "../components/home/Projects";
import Experience from "../components/home/Experience";
import Contact from "../components/home/Contact";
import Footer from "../components/layout/Footer";
import Stats from "../components/home/Stats";
import BackToTop from "../components/ui/BackToTop";
import CursorGlow from "../components/ui/CursorGlow";
import TechStack from "../components/home/TechStack";
import ScrollProgress from "../components/ui/ScrollProgress";
const Home = () => {
  return (
    
<>
  <CursorGlow />

  <Navbar />

  <Hero />

  <About />

  <Skills />

  <TechStack />

  <Projects />

  <Experience />

  <Stats />

  <Contact />

  <Footer />

  <ScrollProgress />

  <BackToTop />
</>
  );
};

export default Home;