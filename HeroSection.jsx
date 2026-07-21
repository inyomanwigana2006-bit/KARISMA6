const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleCanvas from './ParticleCanvas';

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) { clearInterval(interval); return; }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);
  return timeLeft;
}

const CountdownUnit = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="relative">
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl glass flex items-center justify-center glow-primary">
        <motion.span
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-2xl sm:text-3xl font-display font-bold text-primary"
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </div>
    </div>
    <span className="text-xs sm:text-sm text-muted-foreground mt-2 font-display uppercase tracking-widest">{label}</span>
  </div>
);

export default function HeroSection() {
  const registrationDeadline = new Date('2025-09-15T23:59:59');
  const timeLeft = useCountdown(registrationDeadline);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-phoenix-dark via-phoenix-blue to-phoenix-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,91,31,0.15)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,199,107,0.08)_0%,_transparent_50%)]" />
      <ParticleCanvas />

      {/* Ornamental lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-display text-secondary mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>HMJ SSP Universitas Pendidikan Ganesha</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight"
            >
              <span className="gradient-text">KARISMA</span>
              <br />
              <span className="text-foreground">6</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl text-secondary font-display font-light mt-4 tracking-wide"
            >
              Karya, Inovasi, dan Prestasi Mahasiswa
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-muted-foreground mt-3 max-w-lg mx-auto lg:mx-0 font-body leading-relaxed"
            >
              Kompetisi ilmiah nasional terbesar yang menghimpun karya terbaik 
              mahasiswa Indonesia. Tunjukkan inovasi dan prestasimu di panggung nasional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start"
            >
              <Link to="/registration">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-white font-display text-base px-8 glow-primary hover:scale-105 transition-transform">
                  Daftar Sekarang
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 text-foreground font-display text-base hover:bg-primary/10"
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Pelajari Lebih Lanjut
              </Button>
            </motion.div>

            {/* Countdown */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12"
            >
              <p className="text-sm text-muted-foreground font-display uppercase tracking-[0.2em] mb-4">
                Pendaftaran ditutup dalam
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <CountdownUnit value={timeLeft.days} label="Hari" />
                <CountdownUnit value={timeLeft.hours} label="Jam" />
                <CountdownUnit value={timeLeft.minutes} label="Menit" />
                <CountdownUnit value={timeLeft.seconds} label="Detik" />
              </div>
            </motion.div>
          </div>

          {/* Right Content - Phoenix Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[28rem] lg:h-[28rem]">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 animate-spin" style={{ animationDuration: '20s' }} />
              
              {/* Inner orb */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-phoenix-blue to-phoenix-dark border border-primary/20 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,91,31,0.3)_0%,_transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,_rgba(245,199,107,0.2)_0%,_transparent_60%)]" />
                
                {/* Phoenix symbol */}
                <div className="relative z-10 text-center animate-float">
                  <img src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/b131cb5fa_MASKOTKARISMA.png" alt="Maskot KARISMA" className="w-56 h-56 sm:w-72 sm:h-72 object-contain object-bottom" />
                  <span className="font-heading text-xl sm:text-2xl font-bold gradient-text">KARISMA 6</span>
                </div>
              </div>

              {/* Orbiting elements */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '15s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
              </div>
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }}>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-secondary animate-pulse-glow" />
              </div>
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '18s' }}>
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent animate-pulse-glow" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground font-display uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown className="w-4 h-4 text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}