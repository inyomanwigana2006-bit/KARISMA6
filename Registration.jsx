const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, User, Building2, Users, Trophy, CreditCard, CheckCircle, Flame, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { useToast } from '@/components/ui/use-toast';

const steps = [
  { icon: User, label: 'Data Pribadi' },
  { icon: Building2, label: 'Institusi' },
  { icon: Users, label: 'Tim' },
  { icon: Trophy, label: 'Kategori' },
  { icon: CreditCard, label: 'Pembayaran' },
  { icon: CheckCircle, label: 'Konfirmasi' },
];

const categories = [
  { value: 'lokasara', label: 'LOKASARA' },
  { value: 'essay_siswa', label: 'Essay Siswa' },
  { value: 'essay_mahasiswa', label: 'Essay Mahasiswa' },
];

export default function Registration() {
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentFile, setPaymentFile] = useState(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '',
    institution: '', institution_city: '',
    team_name: '', team_members: [{ name: '', nim: '', role: 'Anggota' }],
    competition_category: '',
  });

  const updateForm = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const addMember = () => {
    if (form.team_members.length < 5) {
      setForm(prev => ({
        ...prev,
        team_members: [...prev.team_members, { name: '', nim: '', role: 'Anggota' }]
      }));
    }
  };

  const updateMember = (index, field, value) => {
    const members = [...form.team_members];
    members[index] = { ...members[index], [field]: value };
    setForm(prev => ({ ...prev, team_members: members }));
  };

  const removeMember = (index) => {
    setForm(prev => ({
      ...prev,
      team_members: prev.team_members.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    if (!paymentFile) return;
    setIsSubmitting(true);
    const { file_url: paymentProofUrl } = await db.integrations.Core.UploadFile({ file: paymentFile });
    await db.entities.Participant.create({
      ...form,
      payment_proof_url: paymentProofUrl,
      payment_status: 'pending_verification',
      payment_amount: 75000,
      registration_status: 'pending',
      submission_status: 'not_submitted',
    });
    const dashboardUrl = `${window.location.origin}/dashboard`;
    try {
      await db.integrations.Core.SendEmail({
        to: form.email,
        subject: 'Pendaftaran & Bukti Pembayaran Diterima - KARISMA 6',
        body: `Halo ${form.full_name},\n\nTerima kasih telah mendaftar KARISMA 6! Pendaftaran dan bukti pembayaran Anda telah kami terima.\n\nDetail Pendaftaran:\n- Nama: ${form.full_name}\n- Email: ${form.email}\n- Institusi: ${form.institution}\n- Kategori: ${form.competition_category}\n- Status Pembayaran: Menunggu Verifikasi\n\nTim kami akan memverifikasi pembayaran Anda dalam 1x24 jam. Anda dapat memantau status pendaftaran Anda melalui dashboard:\n${dashboardUrl}\n\nSalam,\nPanitia KARISMA 6\nHMJ Pendidikan Sejarah - Undiksha`,
      });
    } catch (e) {
      console.warn('Gagal mengirim email:', e);
    }
    toast({ title: 'Pendaftaran Berhasil!', description: 'Bukti pembayaran terupload. Email konfirmasi telah dikirim.' });
    setIsSubmitting(false);
    setStep(5);
  };

  const canNext = () => {
    if (step === 0) return form.full_name && form.email && form.phone;
    if (step === 1) return form.institution && form.institution_city;
    if (step === 2) return form.team_name;
    if (step === 3) return form.competition_category;
    return true;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-phoenix-dark via-phoenix-blue to-phoenix-dark pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,91,31,0.1)_0%,_transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
            <ChevronLeft className="w-4 h-4" />
            <span className="font-display text-sm">Kembali</span>
          </Link>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Flame className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold gradient-text">Pendaftaran</h1>
          <p className="text-muted-foreground font-body mt-2">KARISMA 6 — Karya Ilmiah Siswa Mahasiswa</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-1 sm:gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                i <= step ? 'bg-gradient-to-br from-primary to-accent text-white' : 'bg-muted text-muted-foreground'
              } ${i === step ? 'glow-primary scale-110' : ''}`}>
                <s.icon className="w-4 h-4" />
              </div>
              {i < steps.length - 1 && (
                <div className={`w-6 sm:w-12 h-px transition-colors duration-500 ${i < step ? 'bg-primary' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              {React.createElement(steps[step].icon, { className: 'w-5 h-5 text-primary' })}
              {steps[step].label}
            </h2>

            {step === 0 && (
              <div className="space-y-4">
                <div>
                  <Label className="text-foreground font-display text-sm">Nama Lengkap *</Label>
                  <Input value={form.full_name} onChange={e => updateForm('full_name', e.target.value)} placeholder="Nama lengkap sesuai KTM" className="mt-1 bg-muted border-border/50 font-body" />
                </div>
                <div>
                  <Label className="text-foreground font-display text-sm">Email *</Label>
                  <Input type="email" value={form.email} onChange={e => updateForm('email', e.target.value)} placeholder="email@contoh.com" className="mt-1 bg-muted border-border/50 font-body" />
                </div>
                <div>
                  <Label className="text-foreground font-display text-sm">No. HP / WhatsApp *</Label>
                  <Input value={form.phone} onChange={e => updateForm('phone', e.target.value)} placeholder="08xxxxxxxxxx" className="mt-1 bg-muted border-border/50 font-body" />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label className="text-foreground font-display text-sm">Nama Perguruan Tinggi *</Label>
                  <Input value={form.institution} onChange={e => updateForm('institution', e.target.value)} placeholder="Universitas / Institut / Politeknik" className="mt-1 bg-muted border-border/50 font-body" />
                </div>
                <div>
                  <Label className="text-foreground font-display text-sm">Kota Institusi *</Label>
                  <Input value={form.institution_city} onChange={e => updateForm('institution_city', e.target.value)} placeholder="Kota asal institusi" className="mt-1 bg-muted border-border/50 font-body" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label className="text-foreground font-display text-sm">Nama Tim *</Label>
                  <Input value={form.team_name} onChange={e => updateForm('team_name', e.target.value)} placeholder="Nama tim kamu" className="mt-1 bg-muted border-border/50 font-body" />
                </div>
                <div className="space-y-3">
                  <Label className="text-foreground font-display text-sm">Anggota Tim</Label>
                  {form.team_members.map((member, i) => (
                    <div key={i} className="flex gap-2 items-end">
                      <div className="flex-1">
                        <Input value={member.name} onChange={e => updateMember(i, 'name', e.target.value)} placeholder={`Anggota ${i + 1}`} className="bg-muted border-border/50 font-body text-sm" />
                      </div>
                      <div className="w-32">
                        <Input value={member.nim} onChange={e => updateMember(i, 'nim', e.target.value)} placeholder="NIM" className="bg-muted border-border/50 font-body text-sm" />
                      </div>
                      {form.team_members.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeMember(i)} className="text-destructive shrink-0">×</Button>
                      )}
                    </div>
                  ))}
                  {form.team_members.length < 5 && (
                    <Button variant="outline" size="sm" onClick={addMember} className="text-sm font-display border-primary/30 text-primary">+ Tambah Anggota</Button>
                  )}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <Label className="text-foreground font-display text-sm">Pilih Kategori Kompetisi *</Label>
                <Select value={form.competition_category} onValueChange={v => updateForm('competition_category', v)}>
                  <SelectTrigger className="bg-muted border-border/50 font-body">
                    <SelectValue placeholder="Pilih kategori..." />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.value} value={cat.value} className="font-body">{cat.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="glass rounded-xl p-6 text-center">
                  <p className="text-sm text-muted-foreground font-body mb-2">Total Pembayaran</p>
                  <p className="text-3xl font-display font-bold gradient-text">Rp 75.000</p>
                  <p className="text-xs text-muted-foreground mt-1 font-body">Per tim</p>
                </div>
                <div className="space-y-3">
                  <p className="font-display font-semibold text-foreground text-sm">Metode Pembayaran:</p>
                  <div className="grid grid-cols-3 gap-3">
                    {['QRIS', 'Bank Transfer', 'E-Wallet'].map(method => (
                      <div key={method} className="glass rounded-xl p-4 text-center hover:border-primary/30 transition-all cursor-pointer hover:glow-primary">
                        <p className="text-xs font-display font-medium text-foreground">{method}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-foreground font-display text-sm">Upload Bukti Pembayaran *</Label>
                  <label className="block cursor-pointer mt-2">
                    <div className="border-2 border-dashed border-border/50 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
                      {paymentFile ? (
                        <>
                          <CheckCircle className="w-8 h-8 text-primary mx-auto mb-2" />
                          <p className="text-sm text-primary font-body">{paymentFile.name}</p>
                          <p className="text-xs text-muted-foreground font-body mt-1">Klik untuk ganti file</p>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground font-body">Klik untuk upload bukti pembayaran</p>
                          <p className="text-xs text-muted-foreground font-body mt-1">PNG, JPG, PDF (Max 5MB)</p>
                        </>
                      )}
                    </div>
                    <input type="file" accept="image/*,.pdf" onChange={e => setPaymentFile(e.target.files?.[0] || null)} className="hidden" />
                  </label>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="text-center py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="font-heading text-2xl font-bold gradient-text mb-3">Pendaftaran Berhasil!</h3>
                <p className="text-muted-foreground font-body mb-6">
                  Terima kasih telah mendaftar KARISMA 6. Bukti pembayaran Anda telah kami terima dan akan diverifikasi dalam 1x24 jam. Silakan login untuk memantau status pendaftaran Anda.
                </p>
                <div className="flex gap-3 justify-center">
                  <Link to="/login">
                    <Button className="bg-gradient-to-r from-primary to-accent text-white font-display">
                      Login ke Dashboard
                    </Button>
                  </Link>
                  <Link to="/">
                    <Button variant="outline" className="border-primary/30 text-foreground font-display">
                      Kembali ke Beranda
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => setStep(s => Math.max(0, s - 1))}
              disabled={step === 0}
              className="border-border/50 text-foreground font-display"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            {step < 4 ? (
              <Button
                onClick={() => setStep(s => s + 1)}
                disabled={!canNext()}
                className="bg-gradient-to-r from-primary to-accent text-white font-display"
              >
                Lanjut
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !paymentFile}
                className="bg-gradient-to-r from-primary to-accent text-white font-display"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Daftar Sekarang
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}