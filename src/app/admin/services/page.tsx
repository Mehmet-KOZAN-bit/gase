import { collection, query, orderBy, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { addService } from './actions'
import { Pencil, Plus, Factory, Flame, Building2, Wrench, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

const IconMap: Record<string, any> = {
  Factory: <Factory className="h-10 w-10 text-[var(--admin-accent)]" />,
  Flame: <Flame className="h-10 w-10 text-[var(--admin-accent)]" />,
  Building2: <Building2 className="h-10 w-10 text-[var(--admin-accent)]" />,
  Wrench: <Wrench className="h-10 w-10 text-[var(--admin-accent)]" />,
}

export default async function ServicesAdminPage() {
  const servicesQ = query(collection(db, 'services'), orderBy('createdAt', 'asc'))
  const snap = await getDocs(servicesQ)
  const services = snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[]

  return (
    <div className="max-w-7xl mx-auto py-6">
      {/* Page Header */}
      <div className="mb-12 flex items-center justify-between pb-8 border-b border-slate-200/60">
        <div className="flex items-center gap-5 md:gap-8">
           <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shadow-inner group-hover:scale-110 transition-transform">
              <ShieldCheck className="h-8 w-8 text-[var(--admin-accent)]" />
           </div>
           <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Hizmetleri Yönet</h1>
              <p className="text-slate-500 mt-1 text-sm font-medium">Toplam {services.length} adet uzmanlık alanı</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
        {/* Left: Add Service Form */}
        <div className="xl:col-span-4 sticky top-10">
          <div className="glass-panel rounded-3xl overflow-hidden relative">
            <div className="px-8 py-6 border-b border-slate-100 relative z-10">
               <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                 <Plus className="h-5 w-5 text-[var(--admin-accent)]" /> Yeni Hizmet Tanımla
               </h2>
            </div>
            
            <form action={addService} className="p-8 space-y-8 relative z-10">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Hizmet Adı</label>
                <input 
                  name="title" 
                  required 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400"
                  placeholder="Örn: Fabrika Montajı" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">İkon Seçimi</label>
                <select 
                  name="iconName" 
                  required 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all appearance-none pr-12 cursor-pointer bg-white"
                  style={{ backgroundPosition: 'calc(100% - 20px) 50%', backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundSize: '16px' }}
                >
                  <option value="Factory" className="text-slate-900">🏭 Fabrika (Factory)</option>
                  <option value="Flame" className="text-slate-900">🔥 Kaynak / Alev (Flame)</option>
                  <option value="Building2" className="text-slate-900">🏗️ Konstrüksiyon (Building2)</option>
                  <option value="Wrench" className="text-slate-900">🔧 Bakım / Fix (Wrench)</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Fotoğraf URL (İsteğe Bağlı)</label>
                <input 
                  name="imageUrl" 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400" 
                  placeholder="https://... (.jpg, .png)"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Açıklama</label>
                <textarea 
                  name="description" 
                  rows={5} 
                  required 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400 resize-none" 
                  placeholder="Hizmet detaylarını buraya yazın..."
                />
              </div>
              <button type="submit" className="admin-btn-primary w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm">
                <Plus className="h-5 w-5" /> Hizmeti Aktif Et
              </button>
            </form>
          </div>
        </div>

        {/* Right: Service List */}
        <div className="xl:col-span-8 space-y-6">
          {services.length === 0 ? (
            <div className="glass-panel border-dashed border-slate-200 p-32 text-center rounded-3xl group">
               <Factory className="h-20 w-20 text-slate-300 mx-auto mb-6 group-hover:scale-110 transition-transform duration-500" />
               <p className="text-slate-500 font-black text-2xl tracking-tight">Hizmet listesi boş.</p>
            </div>
          ) : (
            services.map((s: any) => (
              <div key={s.id} className="admin-card p-8 flex flex-col md:flex-row gap-10 group relative overflow-hidden">
                 {/* Icon / Preview */}
                 <div className="w-full md:w-48 h-48 rounded-2xl bg-slate-100 shrink-0 border border-slate-100 flex items-center justify-center relative group-hover:scale-105 transition-all z-10">
                    {s.imageUrl ? (
                       <div className="w-full h-full bg-cover bg-center rounded-2xl transition-all" style={{ backgroundImage: `url(${s.imageUrl})` }} />
                    ) : (
                       <div className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center shadow-lg border border-slate-100">
                          {IconMap[s.iconName] || <Factory className="h-10 w-10 text-[var(--admin-accent)]" />}
                       </div>
                    )}
                 </div>

                 {/* Content */}
                 <div className="flex-1 flex flex-col justify-between py-2 z-10 relative">
                    <div className="space-y-1.5">
                       <h3 className="text-lg font-bold text-slate-900 group-hover:text-[var(--admin-accent)] transition-colors tracking-tight leading-tight">{s.title}</h3>
                       <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 md:pr-10">{s.description}</p>
                    </div>
                    <div className="flex items-center gap-4 pt-6">
                       <Link 
                          href={`/admin/services/${s.id}`} 
                          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-[var(--admin-accent)] hover:text-white transition-all text-sm font-bold active:scale-95"
                       >
                          <Pencil className="h-4 w-4" /> Düzenle
                       </Link>
                    </div>
                 </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
