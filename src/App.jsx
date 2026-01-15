import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import Consultation from './components/Consultation';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services />
      <Results />
      <Testimonials />
      <Consultation />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
