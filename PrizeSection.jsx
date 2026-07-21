import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Crown } from 'lucide-react';

const prizes = [
  { place: 'Juara 1', prize: 'Rp 3.000.000', icon: Crown, color: 'from-yellow-400 to-yellow-600', glow: 'glow-gold', size: 'lg' },
  { place: 'Juara 2', prize: 'Rp 2.000.000', icon: Trophy, color: 'from-gray-300 to-gray-500', glow: '', size: 'md' },
  { place: 'Juara 3', prize: 'Rp 1.000.000', icon: Medal, color: 'from-amber-600 to-amber-800', glow: '', size: 'md' },
  { place: 'Best Paper', prize: 'Rp 500.000', icon: Award, color: 'from-primary to-accent', glow: '', size: 'sm' },
];

export default function PrizeSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-phoenix-blue/30 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,199,107,0.08)_0%,_transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-display uppercase tracking-[0.3em] text-secondary">Hadiah</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4">
            <span className="text-foreground">Prize </span>
            <span className="gradient-text">Pool</span>
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl font-display font-bold text-secondary mt-6 text-glow-gold"
          >
            Rp 10.000.000+
          </motion.p>
          <p className="text-muted-foreground mt-2 font-body">Per kategori kompetisi</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {prizes.map((prize, i) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`group ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className={`glass rounded-2xl p-8 text-center h-full transition-all duration-500 hover:border-primary/30 ${prize.glow} group-hover:glow-primary`}>
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${prize.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <prize.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">{prize.place}</h3>
                <p className="text-2xl font-display font-bold gradient-text">{prize.prize}</p>
                <p className="text-sm text-muted-foreground mt-2 font-body">+ Sertifikat + Merchandise</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}