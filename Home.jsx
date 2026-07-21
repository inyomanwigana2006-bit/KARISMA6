import React from 'react';
import Navbar from '@/components/home/Navbar';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import AboutSection from '@/components/home/AboutSection';
import CompetitionsSection from '@/components/home/CompetitionsSection';
import TimelineSection from '@/components/home/TimelineSection';
import PrizeSection from '@/components/home/PrizeSection';
import FAQSection from '@/components/home/FAQSection';
import ContactSection from '@/components/home/ContactSection';
import Footer from '@/components/home/Footer';
import AIChatbot from '@/components/AIChatbot';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <CompetitionsSection />
      <TimelineSection />
      <PrizeSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <AIChatbot />
    </div>
  );
}