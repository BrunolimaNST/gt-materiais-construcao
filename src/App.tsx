import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrandsAndNetwork } from './components/BrandsAndNetwork';
import { DifferentialsAndAbout } from './components/DifferentialsAndAbout';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LgpdConsent } from './components/LgpdConsent';
import { LocationsSection } from './components/LocationsSection';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { QuickQuoteBuilder } from './components/QuickQuoteBuilder';
import { TrustBar } from './components/TrustBar';

export function App() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [materialsList, setMaterialsList] = useState('');
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleAppendEstimate = (estimateLine: string, categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev : [...prev, categoryId]
    );
    setMaterialsList((prev) =>
      prev.trim() ? `${prev.trim()}\n${estimateLine}` : estimateLine
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ProductCatalog
          selectedCategories={selectedCategories}
          onToggleCategory={handleToggleCategory}
          onAppendEstimate={handleAppendEstimate}
        />
        <BrandsAndNetwork />
        <DifferentialsAndAbout />
        <QuickQuoteBuilder
          selectedCategories={selectedCategories}
          onToggleCategory={handleToggleCategory}
          materialsList={materialsList}
          onChangeMaterialsList={setMaterialsList}
        />
        <LocationsSection />
      </main>
      <Footer onOpenPrivacyModal={() => setPrivacyModalOpen(true)} />
      <FloatingWhatsApp />
      <LgpdConsent
        privacyModalOpen={privacyModalOpen}
        onOpenPrivacyModal={() => setPrivacyModalOpen(true)}
        onClosePrivacyModal={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
}

export default App;
