'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { SkillsGalaxy } from '@/components/skills/SkillsGalaxy';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { CreativeWorldSection } from '@/components/creations/CreativeWorldSection';
import { CertificatesSection } from '@/components/certificates/CertificatesSection';
import { JourneySection } from '@/components/journey/JourneySection';
import { ContactSection } from '@/components/contact/ContactSection';
import { Footer } from '@/components/footer/Footer';
import { WorldTransition } from '@/components/transitions/WorldTransition';
import { CinematicIntro } from '@/components/cinematic/CinematicIntro';

// Dynamically import Three.js Canvas to ensure zero SSR conflicts
const CinematicCanvas = dynamic(
  () => import('@/components/3d/CinematicCanvas').then((mod) => mod.CinematicCanvas),
  { ssr: false }
);

export default function Home() {
  const [introActive, setIntroActive] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  // Handle smooth scroll navigation
  const handleNavigate = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (!targetElement) return;

    // Use Lenis if available
    const win = window as unknown as { __lenis?: { scrollTo: (target: HTMLElement | string) => void } };
    if (win.__lenis) {
      win.__lenis.scrollTo(targetElement);
    } else {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    const win = window as unknown as { __lenis?: { scrollTo: (pos: number) => void } };
    if (win.__lenis) {
      win.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Observe active section on scroll
  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'skills',
      'projects',
      'creations',
      'certificates',
      'journey',
      'contact',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen bg-midnight-900 text-ivory-200 overflow-x-hidden">
      {/* Three.js Interactive 3D Cosmos & Environment Canvas */}
      <CinematicCanvas />

      {/* Cinematic Introduction Overlay */}
      {introActive && (
        <CinematicIntro onComplete={() => setIntroActive(false)} />
      )}

      {/* Floating Glass Navigation (Visible once intro is completed) */}
      {!introActive && (
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onReplayIntro={() => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            setIntroActive(true);
          }}
        />
      )}

      {/* Content Container (Smooth emergence once intro completes or is skipped) */}
      <div className={`transition-opacity duration-1000 ${introActive ? 'opacity-0 pointer-events-none invisible' : 'opacity-100 visible'}`}>
        {/* Section 0: Signature Hero Experience */}
        <HeroSection onNavigate={handleNavigate} />

        {/* Transition Event A: Circular Energy Portal */}
        <WorldTransition
          type="portal"
          label="PORTAL GATE"
          sublabel="IDENTITY SECTOR"
        />

        {/* Section 1: About Me — The Identity World */}
        <AboutSection />

        {/* Transition Event C: Horizontal World Shift */}
        <WorldTransition
          type="horizontal-shift"
          label="WORLD SHIFT"
          sublabel="SYNAPSE EXPANSION"
        />

        {/* Section 2: Skills — Interactive Technology Galaxy */}
        <SkillsGalaxy />

        {/* Transition Event B: 3D Camera Fly-through */}
        <WorldTransition
          type="flythrough"
          label="DEPTH WARP"
          sublabel="PROJECT MATRIX"
        />

        {/* Section 3: Projects — Cinematic Project Gallery */}
        <ProjectsSection />

        {/* Transition Event E: Cinematic Mask Reveal */}
        <WorldTransition
          type="cinematic-mask"
          label="CINEMA APERTURE"
          sublabel="STUDIO REALM"
        />

        {/* Section 4: Creative World — Digital Film Studio */}
        <CreativeWorldSection />

        {/* Transition Event H: Controlled Light Beam Sweep */}
        <WorldTransition
          type="light-sweep"
          label="PRISMATIC SWEEP"
          sublabel="CREDENTIAL VAULT"
        />

        {/* Section 5: Certificates & Achievements */}
        <CertificatesSection />

        {/* Transition Event F: 3D Geometric Object Morphing */}
        <WorldTransition
          type="geometric-morph"
          label="NODE RELAY"
          sublabel="SPATIAL TIMELINE"
        />

        {/* Section 6: Education & Experience — Journey Timeline */}
        <JourneySection />

        {/* Transition Event G: Perspective Deep Zoom */}
        <WorldTransition
          type="perspective-zoom"
          label="EVENT HORIZON"
          sublabel="FINAL CONVERGENCE"
        />

        {/* Section 7: Contact — Final Digital Destination */}
        <ContactSection />

        {/* Signature Footer */}
        <Footer onScrollToTop={handleScrollToTop} />
      </div>
    </main>
  );
}

