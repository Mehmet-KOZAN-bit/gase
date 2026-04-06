'use client'

import { useActionState, useEffect } from 'react'
import { updateSettings } from './actions'
import { CheckCircle2 } from 'lucide-react'

const initialState = { success: false }

export default function SettingsForm({ settings }: { settings: any }) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      return await updateSettings(formData);
    },
    initialState
  );

  return (
    <form action={formAction} className="space-y-8 max-w-4xl glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--admin-accent)] to-transparent opacity-50"></div>
      
      {state?.success && (
        <div className="bg-emerald-50 text-emerald-600 p-5 rounded-2xl border border-emerald-100 flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-500 shadow-sm">
          <div className="bg-emerald-100 p-2 rounded-xl">
             <CheckCircle2 className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <h4 className="font-black text-lg text-emerald-800">Başarıyla Kaydedildi</h4>
            <p className="text-sm font-medium opacity-80 mt-0.5">Ayarlar güncellendi! Site üzerindeki metinler anında değişti.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200/60 pb-4 mb-6">İletişim Bilgileri</h3>
          
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Site Genel Adı</label>
            <input 
              name="siteName" 
              defaultValue={settings?.siteName} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all" 
              required 
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Telefon Numarası</label>
            <input 
              name="phone" 
              defaultValue={settings?.phone} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all" 
              required 
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">WhatsApp Numarası</label>
            <input 
              name="whatsappNumber" 
              defaultValue={settings?.whatsappNumber} 
              placeholder="905551234567 (başında + olmadan)"
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400 focus:placeholder:opacity-50" 
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">E-Posta Adresi</label>
            <input 
              name="email" 
              type="email"
              defaultValue={settings?.email} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all" 
              required 
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Adres</label>
            <textarea 
              name="address" 
              defaultValue={settings?.address} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full h-32 transition-all resize-none" 
              required 
            />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200/60 pb-4 mb-6">Anasayfa Yazıları</h3>
          
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Büyük Başlık (Hero)</label>
            <input 
              name="heroTitle" 
              defaultValue={settings?.heroTitle} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all" 
              required 
            />
          </div>
          
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Alt Başlık (Hero Subtitle)</label>
            <textarea 
              name="heroSubtitle" 
              defaultValue={settings?.heroSubtitle} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full h-28 transition-all resize-none" 
              required 
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Hakkımızda Özet Yazısı</label>
            <textarea 
              name="aboutText" 
              defaultValue={settings?.aboutText} 
              className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full h-40 transition-all resize-none" 
              required 
            />
          </div>
          
          <div className="pt-6">
            <button type="submit" disabled={isPending} className={`admin-btn-primary w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] ${isPending ? 'opacity-70 cursor-not-allowed grayscale-[20%]' : ''}`}>
              {isPending ? "Kaydediliyor..." : "Tüm Ayarları Kaydet"}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
