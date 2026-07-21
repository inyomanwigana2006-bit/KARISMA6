const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';

import { Award, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardCertificate() {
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
  const hasCertificate = participant?.certificate_url;

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Sertifikat</h1>
        <p className="text-muted-foreground font-body text-sm mb-8">Download sertifikat keikutsertaan KARISMA 6</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-6">
          <Award className="w-10 h-10 text-primary" />
        </div>

        {hasCertificate ? (
          <>
            <h2 className="font-heading text-xl font-bold gradient-text mb-3">Sertifikat Tersedia!</h2>
            <p className="text-muted-foreground font-body text-sm mb-6">
              Selamat! Sertifikat keikutsertaan Anda sudah tersedia untuk diunduh.
            </p>
            <a href={participant.certificate_url} target="_blank" rel="noopener noreferrer">
              <Button className="bg-gradient-to-r from-primary to-accent text-white font-display">
                <Download className="w-4 h-4 mr-2" />
                Download Sertifikat
              </Button>
            </a>
          </>
        ) : (
          <>
            <h2 className="font-heading text-xl font-bold text-foreground mb-3">Sertifikat Belum Tersedia</h2>
            <p className="text-muted-foreground font-body text-sm">
              Sertifikat akan tersedia setelah acara KARISMA 6 selesai. Pastikan Anda telah menyelesaikan seluruh tahapan kompetisi.
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}