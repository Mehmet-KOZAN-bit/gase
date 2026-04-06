import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import SettingsForm from './SettingsForm'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const settingsSnap = await getDocs(collection(db, 'settings'))
  const settings = settingsSnap.empty ? null : settingsSnap.docs[0].data()

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Site Ayarları</h1>
      <p className="text-slate-500 font-medium mb-10 text-lg">Buradan anasayfa yazılarını, iletişim bilgilerini ve genel site başlığını güncelleyebilirsiniz.</p>
      
      <SettingsForm settings={settings} />
    </div>
  )
}
