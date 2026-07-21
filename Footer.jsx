import React from 'react';
import { Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative border-t border-border/30">
      <div className="absolute inset-0 bg-gradient-to-t from-phoenix-blue/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-heading text-lg font-bold gradient-text">KARISMA</span>
                <span className="font-heading text-lg font-bold text-foreground ml-1">6</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              Karya, Inovasi, dan Prestasi Mahasiswa 6<br />
              HMJ SSP Universitas Pendidikan Ganesha
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-foreground mb-4">Tautan</h4>
            <div className="space-y-2">
              {['Beranda', 'Tentang', 'Kompetisi', 'Timeline', 'FAQ'].map(link => (
                <button
                  key={link}
                  onClick={() => document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors font-body"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-foreground mb-4">Akun</h4>
            <div className="space-y-2">
              <Link to="/login" className="block text-sm text-muted-foreground hover:text-primary transition-colors font-body">Masuk</Link>
              <Link to="/register" className="block text-sm text-muted-foreground hover:text-primary transition-colors font-body">Daftar</Link>
              <Link to="/dashboard" className="block text-sm text-muted-foreground hover:text-primary transition-colors font-body">Dashboard</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30 text-center">
          <p className="text-sm text-muted-foreground font-body">
            © 2025 KARISMA 6 — HMJ SSP Universitas Pendidikan Ganesha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}