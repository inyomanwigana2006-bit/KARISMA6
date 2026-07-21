const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FileText, CreditCard, Upload, Bell, Award, LogOut, Menu, X, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { useQuery } from '@tanstack/react-query';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: FileText, label: 'Pendaftaran', path: '/dashboard/registration' },
  { icon: CreditCard, label: 'Pembayaran', path: '/dashboard/payment' },
  { icon: Upload, label: 'Submission', path: '/dashboard/submission' },
  { icon: Bell, label: 'Pengumuman', path: '/dashboard/announcements' },
  { icon: Award, label: 'Sertifikat', path: '/dashboard/certificate' },
];

const adminMenuItems = [
  { icon: CreditCard, label: 'Rekap Pembayaran', path: '/admin/payment-recap' },
  { icon: Award, label: 'Kelola Piagam', path: '/admin/certificates' },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { data: user } = useQuery({ queryKey: ['me'], queryFn: () => db.auth.me() });
  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 bg-card border-r border-border/30 flex-col fixed inset-y-0 left-0 z-30">
        <div className="p-6 border-b border-border/30">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/109a046d3_LOGOKARISMA.png"
              alt="KARISMA 6"
              className="w-10 h-10 object-contain"
            />
            <div>
              <span className="font-heading text-lg font-bold gradient-text">KARISMA</span>
              <span className="font-heading text-lg font-bold text-foreground ml-1">6</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-sm transition-all duration-300 ${
                location.pathname === item.path
                  ? 'bg-primary/10 text-primary glow-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        {isAdmin && (
          <div className="px-4 pb-2 border-t border-border/30 pt-4">
            <p className="text-xs font-display uppercase tracking-widest text-muted-foreground mb-2 px-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3" /> Admin
            </p>
            {adminMenuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-sm transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'bg-secondary/10 text-secondary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </div>
        )}
        <div className="p-4 border-t border-border/30">
          <button
            onClick={() => db.auth.logout()}
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-display text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 glass py-3 px-4 flex items-center justify-between">
        <button onClick={() => setSidebarOpen(true)} className="p-2 text-foreground">
          <Menu className="w-6 h-6" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/b131cb5fa_MASKOTKARISMA.png"
            alt="Maskot KARISMA"
            className="w-9 h-9 object-contain"
          />
        </Link>
        <div className="w-10" />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="absolute left-0 top-0 bottom-0 w-72 bg-card border-r border-border/30 flex flex-col"
          >
            <div className="p-6 border-b border-border/30 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3">
                <img
                  src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/109a046d3_LOGOKARISMA.png"
                  alt="KARISMA 6"
                  className="w-10 h-10 object-contain"
                />
                <span className="font-heading font-bold gradient-text">KARISMA 6</span>
              </Link>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-sm transition-all ${
                    location.pathname === item.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-border/30">
              <button
                onClick={() => db.auth.logout()}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-display text-sm text-muted-foreground hover:text-destructive w-full"
              >
                <LogOut className="w-5 h-5" />
                Keluar
              </button>
            </div>
          </motion.aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}