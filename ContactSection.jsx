import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contacts = [
  { icon: Mail, label: 'Email', value: 'karisma6@undiksha.ac.id', href: 'mailto:karisma6@undiksha.ac.id' },
  { icon: Phone, label: 'WhatsApp', value: '+62 812-XXXX-XXXX', href: 'https://wa.me/62812XXXXXXXX' },
  { icon: Instagram, label: 'Instagram', value: '@karisma6_undiksha', href: 'https://instagram.com/karisma6_undiksha' },
  { icon: MapPin, label: 'Lokasi', value: 'Undiksha, Singaraja, Bali', href: '#' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-phoenix-blue/30 to-background" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary">Hubungi Kami</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 gradient-text">
            Kontak
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:border-primary/30 transition-all duration-500 hover:glow-primary group block"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <contact.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-foreground mb-1">{contact.label}</h3>
              <p className="text-sm text-muted-foreground font-body">{contact.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}