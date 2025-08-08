import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton, { WhatsAppProvider } from './components/WhatsAppButton';
import AudioButton from './components/AudioButton';
import Home from './pages/Home';
import QuemSomos from './pages/QuemSomos';
import NossaHistoria from './pages/NossaHistoria';
import SejaAfiliado from './pages/SejaAfiliado';
import Contato from './pages/Contato';
import Galeria from './pages/Galeria';

function AppContent() {
  const { isRTL } = useLanguage();
  
  return (
    <div className={`App ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quem-somos" element={<QuemSomos />} />
            <Route path="/nossa-historia" element={<NossaHistoria />} />
            <Route path="/seja-afiliado" element={<SejaAfiliado />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <AudioButton />
      </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <WhatsAppProvider>
        <Router>
          <AppContent />
        </Router>
      </WhatsAppProvider>
    </LanguageProvider>
  );
}

export default App;
