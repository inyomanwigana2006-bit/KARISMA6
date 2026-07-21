const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { CheckCircle, XCircle, Clock, Download, Search, Filter, CreditCard, TrendingUp, Users, DollarSign, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

const STATUS_LABEL = {
  unpaid: { label: 'Belum Bayar', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  pending_verification: { label: 'Menunggu Verifikasi', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  verified: { label: 'Terverifikasi', color: 'text-green-400', bg: 'bg-green-400/10' },
  rejected: { label: 'Ditolak', color: 'text-red-400', bg: 'bg-red-400/10' },
};

const CATEGORY_LABEL = {
  essay: 'Essay', poster: 'Poster', short_film: 'Film Pendek',
  photography: 'Fotografi', infographic: 'Infografis', web_design: 'Web Design',
  app_development: 'App Dev', data_science: 'Data Science', ui_ux: 'UI/UX', business_plan: 'Business Plan',
};

export default function AdminPaymentRecap() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewProof, setViewProof] = useState(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: participants = [], isLoading } = useQuery({
    queryKey: ['all-participants'],
    queryFn: () => db.entities.Participant.list('-created_date', 200),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }) => db.entities.Participant.update(id, { payment_status: status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-participants'] });
      toast({ title: 'Status diperbarui' });
    },
  });

  const filtered = participants.filter(p => {
    const matchSearch = p.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      p.institution?.toLowerCase().includes(search.toLowerCase()) ||
      p.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || p.payment_status === filterStatus;
    return matchSearch && matchStatus;
  });

  // Stats
  const total = participants.length;
  const verified = participants.filter(p => p.payment_status === 'verified').length;
  const pending = participants.filter(p => p.payment_status === 'pending_verification').length;
  const totalIncome = participants.filter(p => p.payment_status === 'verified').reduce((sum, p) => sum + (p.payment_amount || 75000), 0);

  const exportCSV = () => {
    const headers = ['Nama', 'Email', 'Institusi', 'Kategori', 'Status Bayar', 'Jumlah', 'Tanggal Daftar'];
    const rows = filtered.map(p => [
      p.full_name, p.email, p.institution,
      CATEGORY_LABEL[p.competition_category] || p.competition_category,
      STATUS_LABEL[p.payment_status]?.label || p.payment_status,
      p.payment_amount || 75000,
      p.created_date ? new Date(p.created_date).toLocaleDateString('id-ID') : '',
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'rekap-pembayaran-karisma6.csv'; a.click();
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-1">Rekap Pembayaran</h1>
        <p className="text-muted-foreground font-body text-sm">Verifikasi & rekap data pembayaran peserta KARISMA 6</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, label: 'Total Peserta', value: total, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { icon: CheckCircle, label: 'Terverifikasi', value: verified, color: 'text-green-400', bg: 'bg-green-400/10' },
          { icon: Clock, label: 'Menunggu', value: pending, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          { icon: DollarSign, label: 'Total Pemasukan', value: `Rp ${totalIncome.toLocaleString('id-ID')}`, color: 'text-primary', bg: 'bg-primary/10' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-xs text-muted-foreground font-display uppercase tracking-wider">{s.label}</p>
            <p className={`font-display font-bold text-lg mt-1 ${s.color}`}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters & Export */}
      <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Cari nama, email, institusi..." className="pl-9 bg-muted border-none" />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2 rounded-xl bg-muted border border-border/30 text-foreground font-display text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="all">Semua Status</option>
          <option value="unpaid">Belum Bayar</option>
          <option value="pending_verification">Menunggu Verifikasi</option>
          <option value="verified">Terverifikasi</option>
          <option value="rejected">Ditolak</option>
        </select>
        <Button onClick={exportCSV} variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 font-display gap-2">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/30 bg-muted/30">
                {['Peserta', 'Institusi', 'Kategori', 'Status', 'Bukti', 'Aksi'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-display uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-12 text-muted-foreground font-body text-sm">Memuat data...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-muted-foreground font-body text-sm">Tidak ada data</td></tr>
              ) : filtered.map(p => {
                const st = STATUS_LABEL[p.payment_status] || STATUS_LABEL.unpaid;
                return (
                  <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-display font-medium text-foreground text-sm">{p.full_name}</p>
                      <p className="text-xs text-muted-foreground font-body">{p.email}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground font-body">{p.institution}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-display text-foreground bg-muted px-2 py-1 rounded-lg">
                        {CATEGORY_LABEL[p.competition_category] || p.competition_category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-display px-2.5 py-1 rounded-full ${st.bg} ${st.color}`}>
                        {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {p.payment_proof_url ? (
                        <button onClick={() => setViewProof(p.payment_proof_url)}
                          className="flex items-center gap-1 text-xs text-primary hover:underline font-display">
                          <Eye className="w-3 h-3" /> Lihat
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground font-body">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {p.payment_status === 'pending_verification' && (
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateMutation.mutate({ id: p.id, status: 'verified' })}
                            className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300 font-display bg-green-400/10 px-2 py-1 rounded-lg transition-colors">
                            <CheckCircle className="w-3 h-3" /> Verifikasi
                          </button>
                          <button onClick={() => updateMutation.mutate({ id: p.id, status: 'rejected' })}
                            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 font-display bg-red-400/10 px-2 py-1 rounded-lg transition-colors">
                            <XCircle className="w-3 h-3" /> Tolak
                          </button>
                        </div>
                      )}
                      {p.payment_status === 'verified' && (
                        <span className="text-xs text-green-400 font-display">✓ Verified</span>
                      )}
                      {(p.payment_status === 'unpaid' || p.payment_status === 'rejected') && (
                        <span className="text-xs text-muted-foreground font-body">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-border/20 text-xs text-muted-foreground font-body">
            Menampilkan {filtered.length} dari {participants.length} peserta
          </div>
        )}
      </div>

      {/* Proof Modal */}
      {viewProof && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setViewProof(null)}>
          <div className="max-w-lg w-full glass rounded-2xl p-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-foreground">Bukti Pembayaran</h3>
              <button onClick={() => setViewProof(null)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>
            <img src={viewProof} alt="Bukti" className="w-full rounded-xl" onError={e => e.target.src = viewProof} />
            <a href={viewProof} target="_blank" rel="noopener noreferrer">
              <Button className="w-full mt-3 bg-gradient-to-r from-primary to-accent text-white font-display gap-2">
                <Download className="w-4 h-4" /> Buka di Tab Baru
              </Button>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}