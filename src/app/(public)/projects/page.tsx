import { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { collection, query, orderBy, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"

export const metadata: Metadata = {
  title: "Projelerimiz | EndüstriPro",
  description: "Endüstriyel boru montajı, kaynak ve çelik konstrüksiyon projelerimizin portföyünü inceleyin.",
}

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const projectsQ = query(collection(db, 'projects'), orderBy('createdAt', 'desc'))
  const snap = await getDocs(projectsQ)
  const projects = snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card w-full py-20 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-foreground">Projelerimiz<span className="text-accent"></span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Başarıyla tamamlanmış büyük ölçekli endüstriyel proje portföyümüzü keşfedin. Her seferinde kalite ve hassasiyet sağlandı.
          </p>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {projects.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">Henüz eklenmiş proje bulunmuyor.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="group bg-card rounded-xl border border-border overflow-hidden flex flex-col hover:border-accent/50 transition-colors shadow-sm relative">
                  <Link href={`/projects/${project.id}`} className="absolute inset-0 z-0"></Link>
                  <div className="relative h-64 w-full overflow-hidden pointer-events-none">
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${project.imageUrl || 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&q=80'})` }}
                    />
                    <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-sm text-accent text-xs font-semibold px-3 py-1 rounded-full border border-white/10">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col relative z-10 pointer-events-none">
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm flex-1 leading-relaxed line-clamp-3">{project.description}</p>
                    <div className="mt-6 flex items-center text-accent font-semibold text-sm group-hover:text-accent-hover transition-colors">
                      Projeyi İncele <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Bir sonraki projenize başlamaya hazır mısınız?</h2>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 text-sm font-semibold text-accent transition-colors hover:bg-gray-100"
          >
            Ücretsiz Teklif İsteyin
          </Link>
        </div>
      </section>
    </div>
  )
}
