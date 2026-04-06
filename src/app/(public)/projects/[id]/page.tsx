import { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Calendar, Tag, CheckCircle2 } from "lucide-react"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { notFound } from "next/navigation"

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const pDoc = await getDoc(doc(db, 'projects', id))
  if (!pDoc.exists()) return { title: 'Proje Bulunamadı | EndüstriPro' }
  const project = pDoc.data()
  return {
    title: `${project.title} | EndüstriPro Projeleri`,
    description: project.description.substring(0, 160) + '...',
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const pDoc = await getDoc(doc(db, 'projects', id))
  
  if (!pDoc.exists()) {
    notFound()
  }

  const project = pDoc.data()

  // Format date if it exists
  const formattedDate = project.createdAt 
    ? new Date(project.createdAt).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' })
    : 'Bilinmiyor';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Header */}
      <section className="bg-card w-full pt-12 pb-16 border-b border-border">
        <div className="container mx-auto px-4 max-w-5xl">
          <Link href="/projects" className="inline-flex items-center text-muted-foreground hover:text-accent transition-colors font-medium mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" /> Projelere Dön
          </Link>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-bold border border-accent/20">
                {project.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">{project.title}</h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-background flex-1">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2 space-y-10">
              {/* Featured Image */}
              <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-sm border border-border relative">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.imageUrl || 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&q=80'})` }}
                />
              </div>

              {/* Description & Content */}
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <h2 className="text-2xl font-bold mb-4 text-foreground">Proje Detayları</h2>
                <div className="text-lg text-muted-foreground whitespace-pre-wrap leading-relaxed">
                  {project.content || project.description}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4 pb-4 border-b border-border text-foreground">Proje Bilgileri</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Tag className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Kategori</p>
                      <p className="text-base font-semibold text-foreground">{project.category}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Eklenme Tarihi</p>
                      <p className="text-base font-semibold text-foreground">{formattedDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Durum</p>
                      <p className="text-base font-semibold text-foreground">Başarıyla Tamamlandı</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-accent/5 rounded-2xl border border-accent/20 p-6">
                <h3 className="font-bold text-lg mb-2 text-foreground">Benzer bir projeniz mi var?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Bu projeye benzer endüstriyel standartlarda bir çözüm üretmek için uzman ekibimizle görüşün.
                </p>
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center bg-accent text-white px-6 py-3 rounded-xl font-bold hover:bg-accent-hover transition-colors"
                >
                  Teklif İsteyin
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
