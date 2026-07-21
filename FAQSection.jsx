import React from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  { q: 'Siapa yang boleh mengikuti KARISMA 6?', a: 'KARISMA 6 terbuka untuk seluruh mahasiswa aktif D3/D4/S1 dari perguruan tinggi di seluruh Indonesia. Peserta wajib melampirkan bukti status mahasiswa aktif.' },
  { q: 'Apakah bisa mendaftar secara individu?', a: 'Ya! Beberapa kategori mengizinkan pendaftaran individu, sementara kategori lain memerlukan tim. Detail persyaratan tim tersedia pada halaman masing-masing kategori kompetisi.' },
  { q: 'Berapa biaya pendaftaran?', a: 'Biaya pendaftaran bervariasi per kategori, mulai dari Rp 50.000 - Rp 100.000 per tim. Informasi detail tersedia saat proses pendaftaran.' },
  { q: 'Bagaimana proses penilaian dilakukan?', a: 'Penilaian dilakukan secara blind review oleh dewan juri yang terdiri dari akademisi dan praktisi profesional. Identitas peserta disembunyikan selama proses penilaian untuk menjamin objektivitas.' },
  { q: 'Apakah peserta akan mendapatkan sertifikat?', a: 'Ya, seluruh peserta akan mendapatkan e-certificate. Pemenang akan mendapat sertifikat khusus beserta hadiah dan merchandise.' },
  { q: 'Bagaimana cara melakukan pembayaran?', a: 'Pembayaran dapat dilakukan melalui QRIS, Transfer Bank, atau E-Wallet. Setelah pembayaran, upload bukti pembayaran melalui dashboard peserta.' },
  { q: 'Apakah kompetisi dilakukan secara online?', a: 'Ya, seluruh proses mulai dari pendaftaran, pengumpulan karya, hingga penilaian dilakukan secara online. Babak final untuk finalis akan dilakukan secara hybrid.' },
  { q: 'Kapan pengumuman pemenang?', a: 'Pengumuman pemenang akan dilakukan pada Awarding Night tanggal 25 Oktober 2025 yang akan disiarkan secara live.' },
];

export default function FAQSection() {
  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-phoenix-blue/20 to-background" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary">Bantuan</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 gradient-text">
            FAQ
          </h2>
          <p className="text-muted-foreground mt-4 font-body">
            Pertanyaan yang sering ditanyakan seputar KARISMA 6
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <AccordionItem value={`faq-${i}`} className="glass rounded-xl border-none px-6 overflow-hidden">
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary transition-colors py-5 text-sm sm:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body leading-relaxed pb-5 text-sm">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}