import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import About from "./components/About.jsx";
import Process from "./components/Process.jsx";
import CtaBanner from "./components/CtaBanner.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";

export default function App() {
  return (
    <div className="bg-ink text-[#f4f4f6] grain-overlay">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
