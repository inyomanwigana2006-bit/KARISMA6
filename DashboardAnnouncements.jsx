const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';

import { Bell, Pin } from 'lucide-react';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

export default function DashboardAnnouncements() {
  const { data: announcements = [], isLoading } = useQuery({
    queryKey: ['announcements'],
    queryFn: () => db.entities.Announcement.list('-created_date'),
  });

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Pengumuman</h1>
        <p className="text-muted-foreground font-body text-sm mb-8">Informasi terbaru seputar KARISMA 6</p>
      </motion.div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      ) : announcements.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center">
          <Bell className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground font-body">Belum ada pengumuman.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((ann, i) => (
            <motion.div
              key={ann.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 hover:border-primary/20 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    ann.type === 'important' ? 'bg-red-400' :
                    ann.type === 'warning' ? 'bg-yellow-400' :
                    ann.type === 'update' ? 'bg-blue-400' : 'bg-green-400'
                  }`} />
                  <h3 className="font-display font-bold text-foreground">{ann.title}</h3>
                  {ann.is_pinned && <Pin className="w-3.5 h-3.5 text-primary" />}
                </div>
                <span className="text-xs text-muted-foreground font-body">
                  {ann.created_date ? format(new Date(ann.created_date), 'd MMM yyyy', { locale: idLocale }) : ''}
                </span>
              </div>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{ann.content}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}