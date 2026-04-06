import { collection, query, where, getCountFromServer, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { Briefcase, Factory, Mail, Users, DatabaseZap } from 'lucide-react'
import Link from 'next/link'
import { seedDatabase } from './seed-actions'

export const dynamic = 'force-dynamic'
export const revalidate = 0 // Force clear cache

export default async function AdminDashboard() {
  const projectSnap = await getCountFromServer(collection(db, 'projects'))
  const projectCount = projectSnap.data().count

  const serviceSnap = await getCountFromServer(collection(db, 'services'))
  const serviceCount = serviceSnap.data().count

  const messageSnap = await getCountFromServer(query(collection(db, 'messages'), where('isRead', '==', false)))
  const unreadMessages = messageSnap.data().count

  const settingsSnap = await getDocs(collection(db, 'settings'))
  const settings = settingsSnap.empty ? null : settingsSnap.docs[0].data()

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Panele Hoş Geldiniz</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Link href="/admin/messages" className="admin-card p-6 p-8 block group">
          <div className="flex items-center gap-6">
            <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl group-hover:scale-110 transition-transform duration-500 shadow-inner">
              <Mail className="h-8 w-8 text-[var(--admin-accent)]" />
            </div>
            <div>
              <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-1">Yeni Mesaj</p>
              <p className="text-4xl font-black text-slate-900">{unreadMessages}</p>
            </div>
          </div>
        </Link>
        <Link href="/admin/projects" className="admin-card p-6 p-8 block group">
          <div className="flex items-center gap-6">
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl group-hover:scale-110 transition-transform duration-500 shadow-inner">
              <Briefcase className="h-8 w-8 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-1">Toplam Proje</p>
              <p className="text-4xl font-black text-slate-900">{projectCount}</p>
            </div>
          </div>
        </Link>
        <div className="admin-card p-6 p-8 block group">
          <div className="flex items-center gap-6">
            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl group-hover:scale-110 transition-transform duration-500 shadow-inner">
              <Factory className="h-8 w-8 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-1">Hizmet Sayısı</p>
              <p className="text-4xl font-black text-slate-900">{serviceCount}</p>
            </div>
          </div>
        </div>
      </div>

      {(projectCount === 0 && serviceCount === 0) && (
        <div className="mt-8 admin-card border-amber-500/30 bg-amber-50 rounded-3xl p-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
            <div className="bg-amber-500/10 p-5 rounded-2xl border border-amber-500/30 shadow-inner">
               <DatabaseZap className="h-10 w-10 text-amber-500" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-slate-900 mb-2">Veritabanı Boş!</h3>
              <p className="text-slate-500 font-medium mb-6 md:mb-0 max-w-2xl">
                Sitenizin çalışması için gerekli olan varsayılan projeler, hizmetler ve ayarlar henüz veritabanına eklenmemiş. Aşağıdaki butona basarak varsayılan demo içeriklerini Firebase'e yazdırabilirsiniz.
              </p>
            </div>
            <form action={seedDatabase} className="shrink-0">
              <button type="submit" className="admin-btn-primary px-8 py-4 rounded-xl font-black flex items-center justify-center gap-3 text-lg w-full md:w-auto">
                <DatabaseZap className="h-5 w-5" />
                Demo İçerik Yükle
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
