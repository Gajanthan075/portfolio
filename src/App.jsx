import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TechnicalProefficiency from "./sections/TechnicalProefficiency";
import AboutMe from "./sections/AboutMe";
import MyProjects from "./sections/MyProjects";
import ContactMe from "./sections/ContactMe";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <TechnicalProefficiency />
      <AboutMe />
      <MyProjects />
      <ContactMe />
      <Footer />
    </div>
  );
};

export default App;
