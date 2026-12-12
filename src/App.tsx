import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { Problems } from './sections/Problems';
import { Solutions } from './sections/Solutions';
import { Cta } from './sections/Cta';
import { Contacts } from './sections/Contacts';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export default function App() {
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  useRevealOnScroll();

  const openLeadModal = () => setLeadModalOpen(true);
  const closeLeadModal = () => setLeadModalOpen(false);

  return (
    <>
      <a href="#main" className="skip-link">
        Перейти к содержанию
      </a>
      <Header onDiscuss={openLeadModal} />
      <main id="main">
        <Hero onDiscuss={openLeadModal} />
        <Services onDiscuss={openLeadModal} />
        <Problems />
        <Solutions />
        <Cta onDiscuss={openLeadModal} />
        <Contacts />
      </main>
      <Footer />
      <ScrollToTop />
      <LeadModal open={leadModalOpen} onClose={closeLeadModal} />
    </>
  );
}
