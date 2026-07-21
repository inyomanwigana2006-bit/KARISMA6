const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { Award, Download, Settings, Send, Search, ImagePlus, Type, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

const CERT_TYPES = [
  { value: 'participant', label: 'Peserta', icon: '📜', color: 'from-blue-500/20 to-blue-600/10' },
  { value: 'finalist', label: 'Finalis', icon: '🏅', color: 'from-purple-500/20 to-purple-600/10' },
  { value: 'winner1', label: 'Juara 1', icon: '🥇', color: 'from-yellow-500/20 to-yellow-600/10' },
  { value: 'winner2', label: 'Juara 2', icon: '🥈', color: 'from-gray-500/20 to-gray-600/10' },
  { value: 'winner3', label: 'Juara 3', icon: '🥉', color: 'from-orange-500/20 to-orange-600/10' },
];

const CATEGORY_LABEL = {
  essay: 'Essay', poster: 'Poster', short_film: 'Film Pendek',
  photography: 'Fotografi', infographic: 'Infografis', web_design: 'Web Design',
  app_development: 'App Development', data_science: 'Data Science', ui_ux: 'UI/UX Design', business_plan: 'Business Plan',
};

// Certificate preview component
function CertificatePreview({ template, participant }) {
  const name = participant?.full_name || 'Nama Peserta';
  const category = CATEGORY_LABEL[participant?.competition_category] || 'Kategori Lomba';
  const institution = participant?.institution || 'Universitas / Institusi';

  return (
    <div
      className="relative w-full aspect-[1.41/1] rounded-xl overflow-hidden flex items-center justify-center"
      style={{
        background: template.bg_color || 'linear-gradient(135deg, #05070B 0%, #071B34 50%, #05070B 100%)',
        fontFamily: template.font_family || 'serif',
      }}
    >
      {/* Background image if set */}
      {template.bg_image_url && (
        <img src={template.bg_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      )}

      {/* Ornament overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute inset-3 border border-secondary/30 rounded-lg pointer-events-none" />
      <div className="absolute inset-5 border border-primary/10 rounded-lg pointer-events-none" />

      {/* Logo */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <img src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/109a046d3_LOGOKARISMA.png"
          alt="KARISMA" className="w-10 h-10 object-contain" />
        <div className="text-center">
          <p className="font-heading text-sm font-bold text-secondary">KARISMA 6</p>
          <p className="text-xs text-muted-foreground font-body">HMJ SSP Undiksha</p>
        </div>
      </div>

      {/* Content */}
      <div className="text-center px-12 pt-10">
        <p className="text-xs font-display uppercase tracking-widest text-muted-foreground mb-2">
          {template.subtitle || 'Sertifikat Keikutsertaan'}
        </p>
        <p className="text-xs font-body text-muted-foreground mb-4">
          {template.body_text || 'Diberikan kepada:'}
        </p>
        <h2 className="font-heading text-2xl font-bold gradient-text mb-1">{name}</h2>
        <p className="text-xs text-muted-foreground font-body mb-4">{institution}</p>
        <div className="w-20 h-px bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mb-4" />
        <p className="text-xs font-display text-foreground/80">
          {template.achievement_text || `Telah berpartisipasi dalam`}
        </p>
        <p className="text-sm font-display font-semibold text-secondary mt-1">
          Kompetisi {category}
        </p>
        <p className="text-xs font-body text-muted-foreground mt-1">
          {template.event_name || 'KARISMA 6 — 2025 · Undiksha, Singaraja'}
        </p>
      </div>

      {/* Footer signature */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-around px-16">
        <div className="text-center">
          <div className="w-24 h-px bg-foreground/30 mb-1" />
          <p className="text-xs font-display text-muted-foreground">Ketua Pelaksana</p>
        </div>
        <div className="text-center">
          <div className="w-24 h-px bg-foreground/30 mb-1" />
          <p className="text-xs font-display text-muted-foreground">Ketua HMJ SSP</p>
        </div>
      </div>
    </div>
  );
}

export default function AdminCertificate() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('template');
  const [selectedType, setSelectedType] = useState('participant');
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [sending, setSending] = useState(false);

  const [template, setTemplate] = useState({
    subtitle: 'Sertifikat Keikutsertaan',
    body_text: 'Diberikan kepada:',
    achievement_text: 'Telah berpartisipasi dalam',
    event_name: 'KARISMA 6 — 2025 · Undiksha, Singaraja',
    bg_color: 'linear-gradient(135deg, #05070B 0%, #071B34 50%, #05070B 100%)',
    bg_image_url: '',
    font_family: 'serif',
  });

  const { data: participants = [] } = useQuery({
    queryKey: ['all-participants'],
    queryFn: () => db.entities.Participant.list('-created_date', 200),
  });

  // Filter by cert type
  const filtered = participants.filter(p => {
    const matchSearch = p.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      p.institution?.toLowerCase().includes(search.toLowerCase());
    if (selectedType === 'participant') return matchSearch && p.submission_status === 'submitted';
    if (selectedType === 'finalist') return matchSearch && (p.rank !== undefined);
    if (selectedType === 'winner1') return matchSearch && p.rank === 1;
    if (selectedType === 'winner2') return matchSearch && p.rank === 2;
    if (selectedType === 'winner3') return matchSearch && p.rank === 3;
    return matchSearch;
  });

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const selectAll = () => {
    if (selectedIds.length === filtered.length) setSelectedIds([]);
    else setSelectedIds(filtered.map(p => p.id));
  };

  const getCertUrl = (participant) => {
    // Generate a placeholder cert URL (in real scenario, backend generates PDF)
    const params = new URLSearchParams({
      name: participant.full_name,
      category: CATEGORY_LABEL[participant.competition_category] || participant.competition_category,
      institution: participant.institution,
      type: selectedType,
    });
    return `/certificate?${params.toString()}`;
  };

  const sendCertificates = async () => {
    if (selectedIds.length === 0) {
      toast({ title: 'Pilih peserta terlebih dahulu', variant: 'destructive' });
      return;
    }
    setSending(true);
    const toUpdate = participants.filter(p => selectedIds.includes(p.id));
    await Promise.all(toUpdate.map(p =>
      db.entities.Participant.update(p.id, {
        certificate_url: getCertUrl(p),
      })
    ));
    queryClient.invalidateQueries({ queryKey: ['all-participants'] });
    toast({ title: `${selectedIds.length} sertifikat berhasil dikirim!`, description: 'Peserta kini dapat mendownload sertifikat di dashboard mereka.' });
    setSelectedIds([]);
    setSending(false);
  };

  const previewParticipant = filtered[0];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-1">Manajemen Piagam</h1>
        <p className="text-muted-foreground font-body text-sm">Buat & kirim sertifikat otomatis untuk peserta, finalis, dan pemenang</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-muted rounded-xl w-fit">
        {[
          { key: 'template', label: 'Template', icon: Settings },
          { key: 'send', label: 'Kirim Sertifikat', icon: Send },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-display text-sm transition-all ${
              activeTab === tab.key ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'template' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Template Editor */}
          <div className="glass rounded-2xl p-6 space-y-5">
            <h2 className="font-display font-bold text-foreground flex items-center gap-2">
              <Type className="w-4 h-4 text-primary" /> Edit Template
            </h2>

            {/* Cert Type Selector */}
            <div>
              <label className="text-xs font-display uppercase tracking-wider text-muted-foreground mb-2 block">Tipe Sertifikat</label>
              <div className="grid grid-cols-3 gap-2">
                {CERT_TYPES.map(t => (
                  <button
                    key={t.value}
                    onClick={() => setSelectedType(t.value)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      selectedType === t.value
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border/30 text-muted-foreground hover:border-primary/30'
                    }`}
                  >
                    <span className="text-lg block">{t.icon}</span>
                    <span className="text-xs font-display">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {[
              { key: 'subtitle', label: 'Judul / Subtitle' },
              { key: 'body_text', label: 'Teks Pembuka' },
              { key: 'achievement_text', label: 'Teks Prestasi' },
              { key: 'event_name', label: 'Nama Acara' },
              { key: 'bg_image_url', label: 'URL Gambar Background (opsional)' },
            ].map(field => (
              <div key={field.key}>
                <label className="text-xs font-display uppercase tracking-wider text-muted-foreground mb-1.5 block">{field.label}</label>
                <Input
                  value={template[field.key]}
                  onChange={e => setTemplate(prev => ({ ...prev, [field.key]: e.target.value }))}
                  className="bg-muted border-border/30 font-body text-sm"
                  placeholder={field.label}
                />
              </div>
            ))}

            <div>
              <label className="text-xs font-display uppercase tracking-wider text-muted-foreground mb-1.5 block">Warna Background</label>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: 'Dark Navy', value: 'linear-gradient(135deg, #05070B 0%, #071B34 50%, #05070B 100%)' },
                  { label: 'Dark Gold', value: 'linear-gradient(135deg, #1a0f00 0%, #2d1f00 50%, #1a0f00 100%)' },
                  { label: 'Dark Purple', value: 'linear-gradient(135deg, #0D0718 0%, #1a0a2e 50%, #0D0718 100%)' },
                  { label: 'Dark Green', value: 'linear-gradient(135deg, #030f08 0%, #071a0e 50%, #030f08 100%)' },
                ].map(bg => (
                  <button
                    key={bg.label}
                    onClick={() => setTemplate(prev => ({ ...prev, bg_color: bg.value }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-display border transition-all ${
                      template.bg_color === bg.value ? 'border-primary text-primary' : 'border-border/30 text-muted-foreground hover:border-primary/30'
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <h2 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-secondary" /> Preview Sertifikat
              </h2>
              <CertificatePreview template={template} participant={previewParticipant} />
              <p className="text-xs text-muted-foreground font-body mt-3 text-center">
                Preview berdasarkan data peserta pertama · {CERT_TYPES.find(t => t.value === selectedType)?.icon} {CERT_TYPES.find(t => t.value === selectedType)?.label}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'send' && (
        <div className="space-y-5">
          {/* Type & Search */}
          <div className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="px-4 py-2 rounded-xl bg-muted border border-border/30 text-foreground font-display text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {CERT_TYPES.map(t => (
                <option key={t.value} value={t.value}>{t.icon} {t.label}</option>
              ))}
            </select>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Cari peserta..." className="pl-9 bg-muted border-none" />
            </div>
            <Button
              onClick={sendCertificates}
              disabled={sending || selectedIds.length === 0}
              className="bg-gradient-to-r from-primary to-accent text-white font-display gap-2 whitespace-nowrap"
            >
              {sending ? 'Mengirim...' : <><Send className="w-4 h-4" /> Kirim {selectedIds.length > 0 ? `(${selectedIds.length})` : ''}</>}
            </Button>
          </div>

          {/* Participant List */}
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-border/20 flex items-center gap-3">
              <input type="checkbox" checked={selectedIds.length === filtered.length && filtered.length > 0}
                onChange={selectAll} className="w-4 h-4 accent-primary" />
              <span className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {filtered.length} Peserta Eligible — {selectedIds.length} Dipilih
              </span>
            </div>
            <div className="divide-y divide-border/20 max-h-[500px] overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground font-body text-sm">
                  <Award className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p>Tidak ada peserta eligible untuk tipe ini</p>
                </div>
              ) : filtered.map(p => (
                <div key={p.id} className="flex items-center gap-4 px-4 py-3 hover:bg-muted/20 transition-colors">
                  <input type="checkbox" checked={selectedIds.includes(p.id)} onChange={() => toggleSelect(p.id)}
                    className="w-4 h-4 accent-primary" />
                  <img
                    src="https://media.db.com/images/public/6a257b25096303f8ffc1137f/b131cb5fa_MASKOTKARISMA.png"
                    className="w-8 h-8 rounded-full object-cover bg-muted"
                    alt=""
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-medium text-foreground text-sm truncate">{p.full_name}</p>
                    <p className="text-xs text-muted-foreground font-body truncate">{p.institution} · {CATEGORY_LABEL[p.competition_category] || p.competition_category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.certificate_url && (
                      <span className="text-xs text-green-400 font-display bg-green-400/10 px-2 py-0.5 rounded-full">Terkirim</span>
                    )}
                    {p.rank && (
                      <span className="text-xs text-secondary font-display bg-secondary/10 px-2 py-0.5 rounded-full">Rank #{p.rank}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}