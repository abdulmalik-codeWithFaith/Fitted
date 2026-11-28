import { useCallback, useState } from "react";
import { useLocation } from "react-router-dom";
import FinalCta from "../components/FinalCta";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Honesty from "../components/Honesty";
import HowItWorks from "../components/HowItWorks";
import TryNowModal from "../components/TryNowModal";

export default function LandingPage() {
  // "Create another CV" on the results page sends people here with the chooser already open.
  const location = useLocation();
  const [modalOpen, setModalOpen] = useState(() =>
    Boolean((location.state as { openChooser?: boolean } | null)?.openChooser)
  );
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <>
      <Header onTryNow={openModal} />
      <main>
        <Hero onTryNow={openModal} />
        <HowItWorks />
        <Honesty />
      </main>
      <FinalCta onTryNow={openModal} />
      <TryNowModal open={modalOpen} onClose={closeModal} />
    </>
  );
}