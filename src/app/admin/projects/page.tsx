import { collection, query, orderBy, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { addProject } from './actions'

import { Pencil as PencilIcon, Plus as PlusIcon, ImageOff as ImageOffIcon, FolderOpen as FolderOpenIcon, GripVertical } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function ProjectsAdminPage() {
  const projectsQ = query(collection(db, 'projects'), orderBy('createdAt', 'desc'))
  const projectsSnap = await getDocs(projectsQ)
  const projects = projectsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[]

  return (
    <div className="max-w-7xl mx-auto py-6">
      {/* Page Header */}
      <div className="mb-12 flex items-center justify-between pb-8 border-b border-slate-200/60">
        <div className="flex items-center gap-5 md:gap-8">
           <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shadow-inner group-hover:scale-110 transition-transform">
              <FolderOpenIcon className="h-8 w-8 text-[var(--admin-accent)]" />
           </div>
           <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Projeleri Yönet</h1>
              <p className="text-slate-500 mt-1 text-sm font-medium">Toplam {projects.length} adet yayınlanmış proje</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
        {/* Left: Add Project Form (Bigger) */}
        <div className="xl:col-span-4 sticky top-10">
          <div className="glass-panel rounded-3xl overflow-hidden relative">
            <div className="px-8 py-6 border-b border-slate-100 relative z-10">
               <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                 <PlusIcon className="h-5 w-5 text-[var(--admin-accent)]" /> Yeni Proje Ekle
               </h2>
            </div>
            
            <form action={addProject} className="p-8 space-y-8 relative z-10">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Proje Başlığı</label>
                <input 
                  name="title" 
                  required 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400"
                  placeholder="Örn: Endüstriyel Tesis Montajı" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Kategori</label>
                <input 
                  name="category" 
                  required 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400" 
                  placeholder="Örn: Boru Hattı / Montaj"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Fotoğraf URL</label>
                <input 
                  name="imageUrl" 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400" 
                  placeholder="https://... (.jpg, .png)"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Kısa Açıklama</label>
                <textarea 
                  name="description" 
                  rows={3} 
                  required 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400 resize-none" 
                  placeholder="Projenin temel özelliklerini buraya yazın..."
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Detaylı İçerik (İsteğe Bağlı)</label>
                <textarea 
                  name="content" 
                  rows={6} 
                  className="glass-input px-4 py-2.5 rounded-xl text-sm font-medium w-full transition-all placeholder:text-slate-400 resize-y min-h-[100px]" 
                  placeholder="Projenin detaylarını uzun uzun anlatabilirsiniz..."
                />
              </div>
              <button type="submit" className="admin-btn-primary w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm">
                <PlusIcon className="h-5 w-5" /> Projeyi Kaydet ve Yayınla
              </button>
            </form>
          </div>
        </div>

        {/* Right: Project List */}
        <div className="xl:col-span-8 space-y-6">
          {projects.length === 0 ? (
            <div className="glass-panel border-dashed border-slate-200 p-32 text-center group rounded-3xl">
               <ImageOffIcon className="h-20 w-20 text-slate-300 mx-auto mb-6 group-hover:scale-110 transition-transform duration-500" />
               <p className="text-slate-500 font-black text-2xl tracking-tight">Henüz bir proje eklemediniz.</p>
            </div>
          ) : (
            projects.map((p: any) => (
              <div key={p.id} className="admin-card p-6 flex flex-col md:flex-row gap-8 group relative overflow-hidden">
                 {/* Drag / Action Indicator */}
                 <div className="absolute left-3 top-1/2 -translate-y-1/2 hidden md:block z-10">
                    <GripVertical className="h-6 w-6 text-slate-200 group-hover:text-[var(--admin-accent)] transition-colors" />
                 </div>

                 {/* Thumbnail */}
                 <div className="w-full md:w-56 h-56 md:h-48 rounded-2xl bg-slate-100 shrink-0 overflow-hidden relative border border-slate-100 md:ml-6 z-10">
                    {p.imageUrl ? (
                       <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${p.imageUrl})` }} />
                    ) : (
                       <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-slate-50">
                          <ImageOffIcon className="h-10 w-10 text-slate-300" />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resim Yok</span>
                       </div>
                    )}
                    <div className="absolute top-4 left-4">
                       <span className="px-4 py-2 rounded-xl bg-white/90 backdrop-blur-md text-[10px] font-black text-[var(--admin-accent)] uppercase tracking-widest border border-slate-200 shadow-sm">
                          {p.category}
                       </span>
                    </div>
                 </div>

                 {/* Content */}
                 <div className="flex-1 flex flex-col justify-between py-2 z-10 relative">
                    <div className="space-y-1.5">
                       <h3 className="text-lg font-bold text-slate-900 group-hover:text-[var(--admin-accent)] transition-colors tracking-tight leading-tight">{p.title}</h3>
                       <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 md:pr-10">{p.description}</p>
                    </div>
                    <div className="flex items-center gap-4 pt-6">
                       <Link 
                          href={`/admin/projects/${p.id}`} 
                          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-[var(--admin-accent)] hover:text-white transition-all text-sm font-bold active:scale-95"
                       >
                          <PencilIcon className="h-4 w-4" /> Düzenle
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
