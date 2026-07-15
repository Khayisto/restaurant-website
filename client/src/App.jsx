import Navbar from "./components/Layout/Navbar";
import Hero from "./components/Home/Hero";
import About from "./components/Home/About";
import WhyChooseUs from "./components/Home/WhyChooseUs";
import Packages from "./components/Services/Packages";
import Platters from "./components/Services/Platters";
import Contact from "./components/Home/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Packages />
      <Platters />
      <Contact />
    </>
  );
}

export default App;