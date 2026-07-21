const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { Upload, FileText, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

export default function DashboardSubmission() {
  const [uploading, setUploading] = useState(false);
  const [notes, setNotes] = useState('');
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
      submission_url: file_url,
      submission_status: 'submitted',
      submission_notes: notes,
    });
    queryClient.invalidateQueries({ queryKey: ['my-participants'] });
    toast({ title: 'Karya Berhasil Diupload!', description: 'Karya Anda telah terkirim untuk penilaian.' });
    setUploading(false);
  };

  const canSubmit = participant?.payment_status === 'verified';

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Submission Karya</h1>
        <p className="text-muted-foreground font-body text-sm mb-8">Upload karya kompetisi KARISMA 6</p>
      </motion.div>

      {!participant ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-muted-foreground font-body">Anda belum terdaftar.</p>
        </div>
      ) : !canSubmit ? (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-muted-foreground font-body">Selesaikan pembayaran terlebih dahulu sebelum mengumpulkan karya.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Status */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-5 h-5 text-primary" />
              <h2 className="font-display font-bold text-foreground">Status Submission</h2>
            </div>
            {participant.submission_status === 'submitted' || participant.submission_status === 'under_review' || participant.submission_status === 'reviewed' ? (
              <div className="flex items-center gap-3 mt-4">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <div>
                  <p className="font-display font-bold text-green-400 capitalize">{participant.submission_status.replace(/_/g, ' ')}</p>
                  {participant.submission_url && (
                    <a href={participant.submission_url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-body">Lihat file</a>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground font-body mt-2">Belum ada karya yang diupload.</p>
            )}
          </motion.div>

          {/* Upload */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
            <h2 className="font-display font-bold text-foreground mb-4">Upload Karya</h2>
            <div className="space-y-4">
              <div>
                <Label className="text-foreground font-display text-sm">Catatan (Opsional)</Label>
                <Textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Deskripsi singkat tentang karya Anda..."
                  className="mt-1 bg-muted border-border/50 font-body"
                />
              </div>
              <label className="block cursor-pointer">
                <div className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                  {uploading ? (
                    <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm text-foreground font-body font-medium">Klik untuk upload karya</p>
                      <p className="text-xs text-muted-foreground font-body mt-1">PDF, DOC, ZIP, atau file sesuai kategori</p>
                    </>
                  )}
                </div>
                <input type="file" onChange={handleUpload} className="hidden" />
              </label>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}