const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { CreditCard, Upload, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

export default function DashboardPayment() {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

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

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !participant) return;

    setUploading(true);
    const { file_url } = await db.integrations.Core.UploadFile({ file });
    await db.entities.Participant.update(participant.id, {
      payment_proof_url: file_url,
      payment_status: 'pending_verification',
      payment_amount: 75000,
    });

    // Kirim email konfirmasi otomatis ke peserta
    const dashboardUrl = `${window.location.origin}/dashboard`;
    try {
      await db.integrations.Core.SendEmail({
        to: participant.email,
        subject: 'Bukti Pembayaran Diterima - KARISMA 6',
        body: `Halo ${participant.full_name},\n\nKami telah menerima bukti pembayaran Anda untuk KARISMA 6. Tim kami akan memverifikasi pembayaran Anda dalam 1x24 jam.\n\nDetail Pendaftaran:\n- Nama: ${participant.full_name}\n- Kategori: ${participant.competition_category}\n- Status: Menunggu Verifikasi\n\nAnda dapat memantau status pendaftaran Anda melalui dashboard di link berikut:\n${dashboardUrl}\n\nTerima kasih telah berpartisipasi dalam KARISMA 6!\n\nSalam,\nPanitia KARISMA 6\nHMJ Pendidikan Sejarah - Undiksha`,
      });
    } catch (e) {
      console.warn('Gagal mengirim email konfirmasi:', e);
    }

    queryClient.invalidateQueries({ queryKey: ['my-participants'] });
    toast({ title: 'Bukti Pembayaran Terupload', description: 'Tim kami akan memverifikasi pembayaran Anda dalam 1x24 jam.' });
    setUploading(false);
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Pembayaran</h1>
        <p className="text-muted-foreground font-body text-sm mb-8">Kelola pembayaran pendaftaran KARISMA 6</p>
      </motion.div>

      {!participant ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-muted-foreground font-body">Anda belum terdaftar. Silakan daftar terlebih dahulu.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Payment Status */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="w-5 h-5 text-primary" />
              <h2 className="font-display font-bold text-foreground">Status Pembayaran</h2>
            </div>
            <div className="flex items-center gap-3">
              {participant.payment_status === 'verified' ? (
                <>
                  <CheckCircle className="w-8 h-8 text-green-400" />
                  <div>
                    <p className="font-display font-bold text-green-400">Terverifikasi</p>
                    <p className="text-sm text-muted-foreground font-body">Pembayaran Anda telah dikonfirmasi.</p>
                  </div>
                </>
              ) : participant.payment_status === 'pending_verification' ? (
                <>
                  <Clock className="w-8 h-8 text-yellow-400" />
                  <div>
                    <p className="font-display font-bold text-yellow-400">Menunggu Verifikasi</p>
                    <p className="text-sm text-muted-foreground font-body">Bukti pembayaran sedang diperiksa.</p>
                  </div>
                </>
              ) : (
                <div>
                  <p className="font-display font-bold text-orange-400">Belum Bayar</p>
                  <p className="text-sm text-muted-foreground font-body">Silakan lakukan pembayaran.</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Payment Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
            <h2 className="font-display font-bold text-foreground mb-4">Informasi Pembayaran</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground font-display uppercase tracking-wider mb-1">Total Bayar</p>
                  <p className="text-2xl font-display font-bold gradient-text">Rp 75.000</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground font-display uppercase tracking-wider mb-1">Bank</p>
                  <p className="text-foreground font-body font-medium">BCA - 1234567890</p>
                  <p className="text-sm text-muted-foreground font-body">a.n. HMJ SSP Undiksha</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground font-display uppercase tracking-wider mb-1">QRIS</p>
                  <div className="w-40 h-40 bg-white rounded-lg mx-auto mt-2 flex items-center justify-center">
                    <span className="text-xs text-gray-500 font-body">QR Code</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Upload Proof */}
          {participant.payment_status !== 'verified' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Upload className="w-5 h-5 text-primary" />
                <h2 className="font-display font-bold text-foreground">Upload Bukti Pembayaran</h2>
              </div>
              <label className="block cursor-pointer">
                <div className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                  {uploading ? (
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground font-body">Klik untuk upload bukti pembayaran</p>
                      <p className="text-xs text-muted-foreground font-body mt-1">PNG, JPG, PDF (Max 5MB)</p>
                    </>
                  )}
                </div>
                <input type="file" accept="image/*,.pdf" onChange={handleUpload} className="hidden" />
              </label>
              {participant.payment_proof_url && (
                <div className="mt-4 p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground font-display">Bukti terupload</p>
                  <a href={participant.payment_proof_url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-body">Lihat bukti pembayaran</a>
                </div>
              )}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}