import { useCallback, useState } from "react";
import FinalCta from "../components/FinalCta";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Honesty from "../components/Honesty";
import HowItWorks from "../components/HowItWorks";
import TryNowModal from "../components/TryNowModal";

export default function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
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