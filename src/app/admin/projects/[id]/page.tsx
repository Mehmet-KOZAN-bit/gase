import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { updateProject, deleteProject } from '../actions'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Trash2 } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

export const dynamic = 'force-dynamic'

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const snap = await getDoc(doc(db, 'projects', id))

  if (!snap.exists()) notFound()

  const project = { id: snap.id, ...snap.data() } as any

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/projects" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Geri
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Projeyi Düzenle</h1>
      </div>

      <form action={updateProject.bind(null, id)} className="bg-card border border-border rounded-2xl p-6 space-y-5 shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Proje Adı</label>
          <input
            name="title"
            defaultValue={project.title}
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Kategori</label>
          <input
            name="category"
            defaultValue={project.category}
            required
            placeholder="Örn: Boru Montajı, Çelik Konstrüksiyon"
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Kısa Açıklama</label>
          <textarea
            name="description"
            defaultValue={project.description}
            rows={3}
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Detaylı İçerik (İsteğe Bağlı)</label>
          <textarea
            name="content"
            defaultValue={project.content}
            rows={8}
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-y min-h-[150px]"
            placeholder="Projenin detaylarını, aşamalarını veya zorluklarını uzun uzun anlatabilirsiniz..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">Resim URL</label>
          <input
            name="imageUrl"
            defaultValue={project.imageUrl}
            placeholder="https://example.com/gorsel.jpg"
            className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
          {project.imageUrl && (
            <div className="mt-3 rounded-xl overflow-hidden border border-border h-48 bg-background">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${project.imageUrl})` }}
              />
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-2">
            Bir resim URL'si girin. Unsplash, imgbb, Cloudinary gibi sitelerden URL alabilirsiniz.
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className={buttonVariants({ className: 'flex-1' })}
          >
            Değişiklikleri Kaydet
          </button>
        </div>
      </form>

      <div className="mt-6 bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
        <h2 className="font-bold text-red-500 mb-2">Tehlikeli Bölge</h2>
        <p className="text-sm text-muted-foreground mb-4">Bu projeyi kalıcı olarak silerseniz geri alınamaz.</p>
        <form action={deleteProject.bind(null, id)}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Trash2 className="h-4 w-4" /> Projeyi Sil
          </button>
        </form>
      </div>
    </div>
  )
}
