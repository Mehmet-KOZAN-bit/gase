import { collection, query, orderBy, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { markAsRead, deleteMessage } from './actions'
import { Check, Trash2 } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function MessagesAdminPage() {
  const messagesQ = query(collection(db, 'messages'), orderBy('createdAt', 'desc'))
  const messagesSnap = await getDocs(messagesQ)
  const messages = messagesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Gelen Mesajlar</h1>
      
      {messages.length === 0 ? (
        <div className="glass-panel p-16 rounded-3xl text-center border-dashed border-slate-200">
          <p className="text-slate-500 font-bold text-xl">Henüz hiç mesaj veya teklif talebi gelmedi.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {messages.map((m: any) => (
            <div key={m.id} className={`admin-card p-6 md:p-8 flex flex-col md:flex-row md:justify-between md:items-center gap-6 relative overflow-hidden transition-all duration-500 ${m.isRead ? 'opacity-70 grayscale-[20%]' : 'border-[var(--admin-accent)] shadow-[0_4px_20px_rgba(255,87,34,0.1)]'}`}>
              {/* Highlight bar for new messages */}
              {!m.isRead && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[var(--admin-accent)]"></div>}
              
              <div className="flex-1 relative z-10 pl-2">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-black text-xl text-slate-900">{m.name}</h3>
                  {!m.isRead && <span className="bg-[var(--admin-accent)]/10 text-[var(--admin-accent)] border border-[var(--admin-accent)]/20 text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">YENİ</span>}
                </div>
                <div className="text-sm font-medium text-slate-500 flex flex-wrap gap-5 mb-4">
                  {m.email && <span className="flex items-center gap-1.5">📧 {m.email}</span>}
                  {m.phone && <span className="flex items-center gap-1.5">📱 {m.phone}</span>}
                  {m.service && <span className="flex items-center gap-1.5">🔧 İlgilendiği Hizmet: <span className="text-slate-900 font-bold">{m.service}</span></span>}
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 relative">
                   <div className="absolute top-2 left-2 text-4xl text-slate-200 font-serif leading-none opacity-50">"</div>
                   <p className="font-medium text-slate-700 relative z-10 pl-4">{m.details}</p>
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-4">
                  Tarih: {m.createdAt ? new Date(m.createdAt).toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "Belirtilmedi"}
                </div>
              </div>
              
              <div className="flex flex-row md:flex-col gap-3 shrink-0 relative z-10 w-full md:w-auto mt-4 md:mt-0">
                {!m.isRead && (
                  <form action={markAsRead.bind(null, m.id)} className="flex-1 md:w-full">
                    <button type="submit" className="w-full flex items-center justify-center gap-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white px-5 py-3 rounded-xl text-sm font-black transition-all active:scale-95 shadow-sm border border-emerald-100">
                      <Check className="h-5 w-5" /> Okundu İşaretle
                    </button>
                  </form>
                )}
                <form action={deleteMessage.bind(null, m.id)} className="flex-1 md:w-full">
                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white px-5 py-3 rounded-xl text-sm font-black transition-all active:scale-95 shadow-sm border border-rose-100">
                    <Trash2 className="h-5 w-5" /> Sil
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
