const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';

import { FileText, CreditCard, Upload, Award, Clock, CheckCircle, AlertCircle, XCircle, Calendar, MapPin, Users, Trophy, ChevronRight, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  confirmed: { label: 'Terkonfirmasi', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
  rejected: { label: 'Ditolak', icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' },
  unpaid: { label: 'Belum Bayar', icon: AlertCircle, color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20' },
  pending_verification: { label: 'Menunggu Verifikasi', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  verified: { label: 'Terverifikasi', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
  not_submitted: { label: 'Belum Submit', icon: AlertCircle, color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20' },
  submitted: { label: 'Terkirim', icon: CheckCircle, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' },
  under_review: { label: 'Dalam Review', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
  reviewed: { label: 'Selesai Review', icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20' },
};

// Jadwal lomba per kategori kompetisi
const competitionSchedules = {
  essay: {
    name: 'Essay',
    icon: '📝',
    color: 'from-blue-500/20 to-blue-600/10',
    accent: 'text-blue-400',
    stages: [
      { stage: 'Pendaftaran & Pengumpulan Karya', date: '1 Juli – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Seleksi & Penilaian', date: '16 – 31 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumuman Finalis', date: '5 September 2025', status: 'upcoming', location: 'Website KARISMA 6' },
      { stage: 'Grand Final & Presentasi', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  poster: {
    name: 'Poster',
    icon: '🎨',
    color: 'from-purple-500/20 to-purple-600/10',
    accent: 'text-purple-400',
    stages: [
      { stage: 'Pendaftaran & Pengumpulan Karya', date: '1 Juli – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Penilaian Dewan Juri', date: '16 – 31 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumuman Pemenang', date: '5 September 2025', status: 'upcoming', location: 'Website KARISMA 6' },
      { stage: 'Penyerahan Hadiah', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  short_film: {
    name: 'Film Pendek',
    icon: '🎬',
    color: 'from-red-500/20 to-red-600/10',
    accent: 'text-red-400',
    stages: [
      { stage: 'Pendaftaran & Upload Film', date: '1 Juli – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Seleksi Administrasi', date: '16 – 20 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Penilaian Juri', date: '21 – 31 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Screening & Pengumuman', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  photography: {
    name: 'Fotografi',
    icon: '📷',
    color: 'from-teal-500/20 to-teal-600/10',
    accent: 'text-teal-400',
    stages: [
      { stage: 'Pendaftaran & Upload Foto', date: '1 Juli – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Penilaian Juri', date: '16 – 31 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumuman Pemenang', date: '5 September 2025', status: 'upcoming', location: 'Website KARISMA 6' },
      { stage: 'Penyerahan Hadiah', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  infographic: {
    name: 'Infografis',
    icon: '📊',
    color: 'from-orange-500/20 to-orange-600/10',
    accent: 'text-orange-400',
    stages: [
      { stage: 'Pendaftaran & Pengumpulan', date: '1 Juli – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Penilaian Juri', date: '16 – 31 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumuman Pemenang', date: '5 September 2025', status: 'upcoming', location: 'Website KARISMA 6' },
      { stage: 'Penyerahan Hadiah', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  web_design: {
    name: 'Web Design',
    icon: '🌐',
    color: 'from-cyan-500/20 to-cyan-600/10',
    accent: 'text-cyan-400',
    stages: [
      { stage: 'Pendaftaran', date: '1 Juli – 31 Juli 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Babak Penyisihan (Submit Karya)', date: '1 – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumuman Finalis', date: '20 Agustus 2025', status: 'upcoming', location: 'Website KARISMA 6' },
      { stage: 'Grand Final & Presentasi', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  app_development: {
    name: 'App Development',
    icon: '📱',
    color: 'from-indigo-500/20 to-indigo-600/10',
    accent: 'text-indigo-400',
    stages: [
      { stage: 'Pendaftaran & Proposal', date: '1 Juli – 31 Juli 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Seleksi Proposal', date: '1 – 10 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Submit Produk Akhir', date: '11 – 20 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Grand Final & Demo', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  data_science: {
    name: 'Data Science',
    icon: '🔬',
    color: 'from-emerald-500/20 to-emerald-600/10',
    accent: 'text-emerald-400',
    stages: [
      { stage: 'Pendaftaran & Submit Dataset', date: '1 Juli – 31 Juli 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengerjaan Analisis', date: '1 – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Submit Laporan', date: '16 – 25 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Presentasi Finalis', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  ui_ux: {
    name: 'UI/UX Design',
    icon: '🎯',
    color: 'from-pink-500/20 to-pink-600/10',
    accent: 'text-pink-400',
    stages: [
      { stage: 'Pendaftaran & Brief Tema', date: '1 Juli – 31 Juli 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumpulan Prototype', date: '1 – 15 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Penilaian Juri', date: '16 – 25 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Presentasi Finalis', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
  business_plan: {
    name: 'Business Plan',
    icon: '💼',
    color: 'from-yellow-500/20 to-yellow-600/10',
    accent: 'text-yellow-400',
    stages: [
      { stage: 'Pendaftaran & Upload Proposal', date: '1 Juli – 31 Juli 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Seleksi Proposal', date: '1 – 10 Agustus 2025', status: 'upcoming', location: 'Online' },
      { stage: 'Pengumuman Finalis', date: '15 Agustus 2025', status: 'upcoming', location: 'Website KARISMA 6' },
      { stage: 'Pitching & Grand Final', date: '20 September 2025', status: 'upcoming', location: 'Undiksha, Singaraja' },
    ]
  },
};

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || statusConfig.pending;
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${cfg.bg} ${cfg.border}`}>
      <cfg.icon className={`w-3.5 h-3.5 ${cfg.color}`} />
      <span className={`text-xs font-display font-medium ${cfg.color}`}>{cfg.label}</span>
    </div>
  );
}

function ProgressStep({ step, index, isLast }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
          step.status === 'done'
            ? 'bg-green-500 border-green-500 text-white'
            : step.status === 'active'
            ? 'bg-primary border-primary text-white'
            : 'bg-muted border-border/50 text-muted-foreground'
        }`}>
          {step.status === 'done' ? <CheckCircle className="w-4 h-4" /> : index + 1}
        </div>
        {!isLast && <div className={`w-0.5 flex-1 my-1 ${step.status === 'done' ? 'bg-green-500/40' : 'bg-border/30'}`} />}
      </div>
      <div className={`pb-6 ${isLast ? '' : ''}`}>
        <p className={`font-display font-semibold text-sm ${
          step.status === 'done' ? 'text-green-400' : step.status === 'active' ? 'text-primary' : 'text-foreground'
        }`}>{step.stage}</p>
        <div className="flex items-center gap-3 mt-1">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" /> {step.date}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" /> {step.location}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: () => db.auth.me(),
  });

  const { data: participants = [] } = useQuery({
    queryKey: ['my-participants'],
    queryFn: () => db.entities.Participant.filter({ email: user?.email }),
    enabled: !!user?.email,
  });

  const { data: announcements = [] } = useQuery({
    queryKey: ['announcements'],
    queryFn: () => db.entities.Announcement.list('-created_date', 3),
  });

  const participant = participants[0];
  const schedule = participant ? competitionSchedules[participant.competition_category] : null;

  const statusCards = [
    {
      icon: FileText,
      label: 'Pendaftaran',
      status: participant?.registration_status || 'pending',
      link: '/dashboard/registration',
    },
    {
      icon: CreditCard,
      label: 'Pembayaran',
      status: participant?.payment_status || 'unpaid',
      link: '/dashboard/payment',
    },
    {
      icon: Upload,
      label: 'Submission',
      status: participant?.submission_status || 'not_submitted',
      link: '/dashboard/submission',
    },
    {
      icon: Award,
      label: 'Sertifikat',
      status: participant?.certificate_url ? 'reviewed' : 'not_submitted',
      link: '/dashboard/certificate',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            Selamat Datang, <span className="gradient-text">{user?.full_name?.split(' ')[0] || 'Peserta'}</span> 👋
          </h1>
          <p className="text-muted-foreground font-body mt-1 text-sm">
            Dashboard Peserta KARISMA 6 · HMJ SSP Undiksha
          </p>
        </div>
        <div className="flex items-center gap-2 glass rounded-xl px-4 py-2">
          <img
            src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/109a046d3_LOGOKARISMA.png"
            alt="KARISMA 6"
            className="w-8 h-8 object-contain"
          />
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-display">ID Peserta</p>
            <p className="text-xs font-mono text-primary font-bold">#{participant?.id?.slice(-8)?.toUpperCase() || '--------'}</p>
          </div>
        </div>
      </motion.div>

      {/* Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statusCards.map((card, i) => {
          const cfg = statusConfig[card.status] || statusConfig.pending;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link to={card.link}>
                <div className="glass rounded-2xl p-4 sm:p-5 hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${cfg.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <card.icon className={`w-4 h-4 ${cfg.color}`} />
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground font-display uppercase tracking-wider mb-2">{card.label}</p>
                  <StatusBadge status={card.status} />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Jadwal Lomba */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display font-bold text-foreground">Jadwal Lomba</h2>
                <p className="text-xs text-muted-foreground">
                  {schedule ? `${schedule.icon} ${schedule.name}` : 'Belum terdaftar'}
                </p>
              </div>
            </div>

            {!participant ? (
              <div className="text-center py-10">
                <img
                  src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/b131cb5fa_MASKOTKARISMA.png"
                  alt="Maskot KARISMA"
                  className="w-32 h-32 object-contain mx-auto mb-4 opacity-70"
                />
                <p className="text-muted-foreground font-body text-sm mb-4">
                  Kamu belum mendaftar kompetisi apapun
                </p>
                <Link to="/registration">
                  <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-display text-sm font-medium hover:opacity-90 transition-opacity">
                    Daftar Sekarang
                  </button>
                </Link>
              </div>
            ) : schedule ? (
              <div className="space-y-0">
                {schedule.stages.map((step, i) => (
                  <ProgressStep
                    key={i}
                    step={step}
                    index={i}
                    isLast={i === schedule.stages.length - 1}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground font-body">Jadwal belum tersedia.</p>
            )}
          </div>
        </motion.div>

        {/* Side Panel */}
        <div className="space-y-5">
          {/* Info Peserta */}
          {participant && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass rounded-2xl p-5"
            >
              <h3 className="font-display font-bold text-foreground text-sm mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" /> Info Peserta
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Nama', value: participant.full_name },
                  { label: 'Institusi', value: participant.institution },
                  { label: 'Tim', value: participant.team_name || '-' },
                  { label: 'Kategori', value: participant.competition_category?.replace(/_/g, ' ') || '-' },
                  { label: 'Kota', value: participant.institution_city || '-' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-start gap-2">
                    <p className="text-xs text-muted-foreground font-display uppercase tracking-wider flex-shrink-0">{label}</p>
                    <p className="text-xs text-foreground font-body text-right capitalize">{value}</p>
                  </div>
                ))}
              </div>
              <Link to="/dashboard/registration" className="mt-4 flex items-center gap-1 text-xs text-primary font-display hover:underline">
                Lihat detail <ChevronRight className="w-3 h-3" />
              </Link>
            </motion.div>
          )}

          {/* Pengumuman Terbaru */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-2xl p-5"
          >
            <h3 className="font-display font-bold text-foreground text-sm mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" /> Pengumuman
            </h3>
            {announcements.length === 0 ? (
              <p className="text-xs text-muted-foreground font-body">Belum ada pengumuman.</p>
            ) : (
              <div className="space-y-3">
                {announcements.map(ann => (
                  <div key={ann.id} className="p-3 rounded-xl bg-muted/40 border border-border/20">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        ann.type === 'important' ? 'bg-red-400' :
                        ann.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                      }`} />
                      <p className="text-xs font-display font-semibold text-foreground leading-tight">{ann.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground font-body line-clamp-2 pl-4">{ann.content}</p>
                  </div>
                ))}
              </div>
            )}
            <Link to="/dashboard/announcements" className="mt-4 flex items-center gap-1 text-xs text-primary font-display hover:underline">
              Lihat semua <ChevronRight className="w-3 h-3" />
            </Link>
          </motion.div>

          {/* Prize Info */}
          {participant && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass rounded-2xl p-5 bg-gradient-to-br from-primary/5 to-accent/5"
            >
              <h3 className="font-display font-bold text-foreground text-sm mb-3 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-secondary" /> Hadiah
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-base">🥇</span>
                  <span className="text-xs font-display text-yellow-400">Juara 1 — Trophy + Sertifikat + Cash</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base">🥈</span>
                  <span className="text-xs font-display text-gray-300">Juara 2 — Trophy + Sertifikat + Cash</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-base">🥉</span>
                  <span className="text-xs font-display text-orange-300">Juara 3 — Trophy + Sertifikat + Cash</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}