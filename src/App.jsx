import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import { useLenis } from './hooks/useLenis';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Apply from './pages/Apply';
import Recruitment from './pages/Recruitment';
import Blog from './pages/Blog';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

import VisaServicesHub from './pages/visa-services/VisaServicesHub';
import VisaCountryPage from './pages/visa-services/VisaCountryPage';

import WorkInEuropeHub from './pages/work-in-europe/WorkInEuropeHub';
import WorkCountryPage from './pages/work-in-europe/WorkCountryPage';

import ImmigrationHub from './pages/immigration/ImmigrationHub';
import ImmigrationCountryPage from './pages/immigration/ImmigrationCountryPage';

function AppContent() {
  useLenis();

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="/privacy-policy" element={<Privacy />} />

          <Route path="/visa-services" element={<VisaServicesHub />} />
          <Route path="/visa-services/:slug" element={<VisaCountryPage />} />

          <Route path="/work-in-europe" element={<WorkInEuropeHub />} />
          <Route path="/work-in-europe/:slug" element={<WorkCountryPage />} />

          <Route path="/immigration" element={<ImmigrationHub />} />
          <Route path="/immigration/:slug" element={<ImmigrationCountryPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
