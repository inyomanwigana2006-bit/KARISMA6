const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';

import { FileText, CheckCircle, Clock, XCircle, Users } from 'lucide-react';

export default function DashboardRegistration() {
  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: () => db.auth.me(),
  });

  const { data: participants = [] } = useQuery({
    queryKey: ['my-participants'],
    queryFn: () => db.entities.Participant.filter({ email: user?.email }),
    enabled: !!user?.email,
  });

  const participant = participants[0];

  const statusMap = {
    pending: { icon: Clock, label: 'Menunggu Konfirmasi', color: 'text-yellow-400', desc: 'Pendaftaran Anda sedang dalam proses verifikasi oleh panitia.' },
    confirmed: { icon: CheckCircle, label: 'Terkonfirmasi', color: 'text-green-400', desc: 'Selamat! Pendaftaran Anda telah dikonfirmasi.' },
    rejected: { icon: XCircle, label: 'Ditolak', color: 'text-red-400', desc: 'Pendaftaran Anda ditolak. Silakan hubungi panitia untuk informasi lebih lanjut.' },
  };

  const status = statusMap[participant?.registration_status] || statusMap.pending;

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Status Pendaftaran</h1>
        <p className="text-muted-foreground font-body text-sm mb-8">Detail pendaftaran KARISMA 6</p>
      </motion.div>

      {!participant ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-muted-foreground font-body">Anda belum terdaftar sebagai peserta.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Status Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <status.icon className={`w-7 h-7 ${status.color}`} />
              </div>
              <div>
                <p className={`font-display font-bold text-lg ${status.color}`}>{status.label}</p>
                <p className="text-sm text-muted-foreground font-body">{status.desc}</p>
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
            <h2 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Detail Pendaftaran
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Nama Lengkap', value: participant.full_name },
                { label: 'Email', value: participant.email },
                { label: 'No. HP', value: participant.phone },
                { label: 'Institusi', value: participant.institution },
                { label: 'Kota', value: participant.institution_city },
                { label: 'Nama Tim', value: participant.team_name },
                { label: 'Kategori', value: participant.competition_category?.replace(/_/g, ' ') },
              ].map(item => (
                <div key={item.label} className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground font-display uppercase tracking-wider">{item.label}</p>
                  <p className="text-foreground font-body mt-1 capitalize">{item.value || '-'}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Team Members */}
          {participant.team_members?.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6">
              <h2 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Anggota Tim
              </h2>
              <div className="space-y-3">
                {participant.team_members.map((member, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-foreground font-body font-medium text-sm">{member.name || '-'}</p>
                      <p className="text-xs text-muted-foreground font-body">NIM: {member.nim || '-'} · {member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}