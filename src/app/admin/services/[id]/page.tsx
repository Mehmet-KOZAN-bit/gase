import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { updateService, deleteService } from '../actions'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Trash2 } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

export const dynamic = 'force-dynamic'

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const snap = await getDoc(doc(db, 'services', id))

  if (!snap.exists()) notFound()

  const service = { id: snap.id, ...snap.data() } as any

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/services" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Geri
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Hizmeti Düzenle</h1>
      </div>

      <form action={updateService.bind(null, id)} className="bg-card border border-border rounded-2xl p-6 space-y-5 shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Hizmet Adı</label>
          <input
            name="title"
            defaultValue={service.title}
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Açıklama</label>
          <textarea
            name="description"
            defaultValue={service.description}
            rows={5}
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">İkon</label>
          <select
            name="iconName"
            defaultValue={service.iconName}
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="Factory">🏭 Fabrika (Factory)</option>
            <option value="Flame">🔥 Alev / Kaynak (Flame)</option>
            <option value="Building2">🏗️ Bina / Konstrüksiyon (Building2)</option>
            <option value="Wrench">🔧 Anahtar / Bakım (Wrench)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Resim URL</label>
          <input
            name="imageUrl"
            defaultValue={service.imageUrl}
            placeholder="https://example.com/gorsel.jpg"
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
          {service.imageUrl && (
            <div className="mt-3 rounded-xl overflow-hidden border border-border h-48 bg-background">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${service.imageUrl})` }}
              />
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-2">
            Unsplash, imgbb veya Cloudinary gibi sitelerden resim URL'si alabilirsiniz.
          </p>
        </div>

        <button type="submit" className={buttonVariants({ className: 'w-full' })}>
          Değişiklikleri Kaydet
        </button>
      </form>

      <div className="mt-6 bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
        <h2 className="font-bold text-red-500 mb-2">Tehlikeli Bölge</h2>
        <p className="text-sm text-muted-foreground mb-4">Bu hizmeti kalıcı olarak silerseniz geri alınamaz.</p>
        <form action={deleteService.bind(null, id)}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Trash2 className="h-4 w-4" /> Hizmeti Sil
          </button>
        </form>
      </div>
    </div>
  )
}
