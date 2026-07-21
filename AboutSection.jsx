import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Target, BookOpen, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-phoenix-blue/30 to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary">Tentang Kami</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4">
            <span className="gradient-text">KARISMA 6</span>
          </h2>
          <p className="mt-4 text-lg font-display text-secondary italic">
            "Menguatkan Generasi Berkarakter melalui Inovasi, Literasi, dan Pemikiran Kritis Menuju Pembangunan Indonesia yang Berkelanjutan"
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent rounded-full" />
              <div className="pl-8">
                <p className="text-lg text-foreground/80 font-body leading-relaxed mb-6">
                  <strong className="text-secondary">KARISMA</strong> (Karya Ilmiah Siswa Mahasiswa) merupakan ajang kompetisi 
                  akademik yang diselenggarakan oleh Himpunan Mahasiswa Jurusan Pendidikan Sejarah 
                  Universitas Pendidikan Ganesha sebagai wadah bagi siswa SMA/sederajat dan mahasiswa untuk 
                  mengembangkan potensi, kreativitas, serta kemampuan berpikir kritis.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed mb-6">
                  KARISMA menghadirkan berbagai cabang perlombaan, yaitu Olimpiade Sejarah, Olimpiade Sosiologi, 
                  Cerdas Cermat (babak final), serta Lomba Esai yang dapat diikuti oleh siswa SMA/sederajat 
                  dan mahasiswa. Melalui rangkaian kegiatan tersebut, peserta diharapkan mampu mengasah 
                  kemampuan analisis, komunikasi, pemecahan masalah, serta menghasilkan gagasan yang inovatif 
                  dan bermanfaat.
                </p>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Dengan semangat kolaborasi dan sportivitas, KARISMA diharapkan menjadi wadah yang menginspirasi 
                  lahirnya generasi unggul yang mampu memberikan dampak positif bagi masyarakat dan Indonesia 
                  di masa depan.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Vision & Mission Cards */}
          <div className="space-y-6">
            {[
              { icon: BookOpen, title: 'Filosofi', desc: 'KARISMA merepresentasikan nilai-nilai akademik, karakter, dan inovasi yang menjadi fondasi dalam membentuk generasi unggul. Setiap generasi muda memiliki potensi untuk menjadi agen perubahan melalui budaya literasi, pemikiran kritis, kreativitas, dan kolaborasi.', color: 'from-primary to-accent' },
              { icon: Target, title: 'Tujuan', desc: 'Mewadahi siswa dan mahasiswa dalam mengembangkan potensi akademik, kreativitas, dan kemampuan berpikir kritis melalui kompetisi yang edukatif dan inspiratif.', color: 'from-secondary to-primary' },
              { icon: Sparkles, title: 'Tema', desc: 'Menguatkan Generasi Berkarakter melalui Inovasi, Literasi, dan Pemikiran Kritis Menuju Pembangunan Indonesia yang Berkelanjutan.', color: 'from-accent to-secondary' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 group hover:glow-primary"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}