import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, BookOpen, GraduationCap, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const categories = [
  { id: 'lokasara', name: 'LOKASARA', icon: Trophy, desc: 'Olimpiade Sejarah & Sosiologi serta Cerdas Cermat yang menguji wawasan, ketajaman berpikir, dan pemahaman peserta.', color: 'from-primary to-accent' },
  { id: 'essay_siswa', name: 'Essay Siswa', icon: BookOpen, desc: 'Lomba esai untuk siswa SMA/sederajat. Tuangkan gagasan ilmiah dan pemikiran kritis dalam karya tulis yang berdampak.', color: 'from-secondary to-primary' },
  { id: 'essay_mahasiswa', name: 'Essay Mahasiswa', icon: GraduationCap, desc: 'Lomba esai untuk mahasiswa D3/D4/S1. Kembangkan gagasan inovatif dan solutif bagi kemajuan bangsa.', color: 'from-accent to-secondary' },
];

export default function CompetitionsSection() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="competitions" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-phoenix-blue/20 to-background" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary">Kategori</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 gradient-text">
            Kompetisi
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto font-body">
            Pilih kategori yang sesuai dengan passion dan keahlianmu. Setiap kategori dirancang 
            untuk menantang kreativitas dan inovasimu.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="relative group cursor-pointer"
            >
              <div className={`glass rounded-2xl p-6 h-full transition-all duration-500 ${
                hoveredId === cat.id ? 'border-primary/40 glow-primary scale-[1.02]' : 'hover:border-primary/20'
              }`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2 text-lg">{cat.name}</h3>
                <AnimatePresence>
                  {hoveredId === cat.id && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs text-muted-foreground font-body leading-relaxed"
                    >
                      {cat.desc}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/registration">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-white font-display glow-primary hover:scale-105 transition-transform">
              Daftar Kompetisi
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}