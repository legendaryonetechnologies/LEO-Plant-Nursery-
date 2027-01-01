import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { BulkEnquirySection } from './sections/BulkEnquirySection';
import { CollectionsSection } from './sections/CollectionsSection';
import { EnquirySection } from './sections/EnquirySection';
import { FaqSection } from './sections/FaqSection';
import { Footer } from './sections/Footer';
import { HeroSection } from './sections/HeroSection';
import { NurseryTourSection } from './sections/NurseryTourSection';
import { SizingSection } from './sections/SizingSection';
import { VisitInfoSection } from './sections/VisitInfoSection';

export function App() {
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [presetInterest, setPresetInterest] = useState<string | null>(null);
  const [presetSize, setPresetSize] = useState<string | null>(null);

  const toggleShortlist = useCallback((id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const removeShortlist = useCallback((id: string) => {
    setShortlistIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearShortlist = useCallback(() => {
    setShortlistIds([]);
  }, []);

  const jumpToEnquiry = useCallback(() => {
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSelectSizingEnquiry = useCallback(
    (sizeLabel: string) => {
      const mapping: Record<string, string> = {
        Compact: 'Compact (15–35 cm)',
        Medium: 'Medium (40–75 cm)',
        Tall: 'Tall (85–150 cm+)',
      };
      setPresetSize(mapping[sizeLabel] ?? 'No preference');
      setPresetInterest('Pots & Planters');
      jumpToEnquiry();
    },
    [jumpToEnquiry]
  );

  const handleStartBulkEnquiry = useCallback(() => {
    setPresetInterest('Bulk / Landscaping Supply');
    setPresetSize('Mixed batch');
    jumpToEnquiry();
  }, [jumpToEnquiry]);

  const clearPresets = useCallback(() => {
    setPresetInterest(null);
    setPresetSize(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#222D26]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1A3124] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F3EB]"
      >
        Skip to main content
      </a>

      <Navbar shortlistCount={shortlistIds.length} onJumpToEnquiry={jumpToEnquiry} />

      <main id="main-content">
        <HeroSection />
        <CollectionsSection
          shortlistIds={shortlistIds}
          onToggleShortlist={toggleShortlist}
          onJumpToEnquiry={jumpToEnquiry}
        />
        <NurseryTourSection />
        <SizingSection onSelectSizingEnquiry={handleSelectSizingEnquiry} />
        <BulkEnquirySection onStartBulkEnquiry={handleStartBulkEnquiry} />
        <VisitInfoSection />
        <FaqSection />
        <EnquirySection
          shortlistIds={shortlistIds}
          onRemoveShortlist={removeShortlist}
          onClearShortlist={clearShortlist}
          presetInterest={presetInterest}
          presetSize={presetSize}
          onClearPresets={clearPresets}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
