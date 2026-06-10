import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Map from "./components/Map";
import Footer from "./components/Footer";
import { FaWhatsapp } from "react-icons/fa";

function App() {
  <a
  href="https://wa.me/919328662576"
  target="_blank"
  rel="noreferrer"
  className="fixed bottom-6 right-6 z-50 bg-green-600 p-4 rounded-full shadow-lg hover:scale-110 duration-300"
>
  <FaWhatsapp size={28} />
</a>
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      
      <Stats />
      <Contact />
      <Map />
      <Footer />
    </>
  );
}

export default App;