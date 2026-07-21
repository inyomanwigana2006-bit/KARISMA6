import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Upload, Search, Award, Trophy } from 'lucide-react';

const timelineSteps = [
  { icon: UserPlus, title: 'Pendaftaran', date: '1 Jul - 15 Sep 2025', desc: 'Daftar dan lengkapi data tim serta pembayaran.' },
  { icon: Upload, title: 'Pengumpulan Karya', date: '16 Sep - 30 Sep 2025', desc: 'Submit karya terbaik sesuai kategori kompetisi.' },
  { icon: Search, title: 'Seleksi & Penilaian', date: '1 Okt - 15 Okt 2025', desc: 'Juri menilai seluruh karya secara blind review.' },
  { icon: Award, title: 'Babak Final', date: '20 Okt 2025', desc: 'Finalis presentasikan karya di hadapan dewan juri.' },
  { icon: Trophy, title: 'Awarding Night', date: '25 Okt 2025', desc: 'Pengumuman pemenang dan malam penghargaan.' },
];

export default function TimelineSection() {
  return (
    <section id="timeline" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-phoenix-blue/20 to-background" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary">Jadwal</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 gradient-text">
            Timeline
          </h2>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Line */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent -translate-y-1/2" />
            
            <div className="flex justify-between relative">
              {timelineSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`flex flex-col items-center w-1/5 ${i % 2 === 0 ? 'pt-0 pb-32' : 'pt-32 pb-0'}`}
                >
                  <div className={`glass rounded-2xl p-5 text-center max-w-[180px] hover:border-primary/30 transition-all duration-500 hover:glow-primary group ${i % 2 === 0 ? 'order-1' : 'order-3'}`}>
                    <h4 className="font-display font-bold text-foreground text-sm mb-1">{step.title}</h4>
                    <p className="text-xs text-primary font-display font-medium mb-2">{step.date}</p>
                    <p className="text-xs text-muted-foreground font-body">{step.desc}</p>
                  </div>

                  <div className="order-2 my-4 relative">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center z-10 relative group-hover:scale-110 transition-transform">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute inset-0 w-14 h-14 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: '3s' }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden">
          <div className="relative pl-8">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-accent/40" />
            
            {timelineSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                <div className="absolute -left-8 top-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <step.icon className="w-4 h-4 text-white" />
                </div>
                <div className="glass rounded-xl p-5 ml-4">
                  <p className="text-xs text-primary font-display font-medium mb-1">{step.date}</p>
                  <h4 className="font-display font-bold text-foreground mb-1">{step.title}</h4>
                  <p className="text-sm text-muted-foreground font-body">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}