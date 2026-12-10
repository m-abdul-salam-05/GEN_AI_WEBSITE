import React, { useState } from 'react';
import { ParticleWaveCanvas } from './components/ParticleWaveCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveModal } from './components/InteractiveModal';

export function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [modalType, setModalType] = useState(null);

  const handleSelectNav = (item) => {
    setActiveNav(item);
    if (item === 'Home') {
      setModalType(null);
    } else {
      setModalType(item);
    }
  };

  const handleCloseModal = () => {
    setModalType(null);
    setActiveNav('Home');
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#060807] text-[#F4F7F5] flex flex-col">
      {/* Animated 3D emerald particle wave backdrop */}
      <ParticleWaveCanvas />

      {/* Floating minimalist navigation */}
      <Navbar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        onOpenModal={setModalType}
      />

      {/* Primary hero composition */}
      <HeroSection onOpenModal={setModalType} />

      {/* Clean interactive overlay for navigation & CTA actions */}
      <InteractiveModal modalType={modalType} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
