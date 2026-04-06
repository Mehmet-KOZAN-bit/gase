import { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Factory, Flame, Building2, Wrench, ShieldCheck, Clock, CheckCircle2 } from "lucide-react"
import { collection, query, orderBy, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"

export const metadata: Metadata = {
  title: "Hizmetlerimiz | EndüstriPro",
  description: "Boru montajı, kaynak, yapısal çelik konstrüksiyonu ve bakımı içeren kapsamlı endüstriyel çözümler.",
}

export const dynamic = 'force-dynamic'

const IconMap: Record<string, any> = {
  "Factory": <Factory className="h-10 w-10 text-accent" />,
  "Flame": <Flame className="h-10 w-10 text-accent" />,
  "Building2": <Building2 className="h-10 w-10 text-accent" />,
  "Wrench": <Wrench className="h-10 w-10 text-accent" />
}

export default async function ServicesPage() {
  const servicesQ = query(collection(db, 'services'), orderBy('createdAt', 'asc'))
  const snap = await getDocs(servicesQ)
  const services = snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-card w-full py-20 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-foreground">Hizmetlerimiz<span className="text-accent"></span></h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uçtan uca endüstriyel müteahhitlik çözümleri. Projenizin her aşamasında uzmanlık, hassasiyet ve güvenlik sağlıyoruz.
          </p>
        </div>
      </section>

      {/* Services List Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">Henüz hizmet eklenmedi. Admin panelinden ekleyebilirsiniz.</p>
          ) : (
            services.map((service, index) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Content Side */}
                <div className="flex-1 space-y-6">
                  <div className="bg-accent/10 w-20 h-20 rounded-xl flex items-center justify-center border border-accent/20">
                    {IconMap[service.iconName] || <Factory className="h-10 w-10 text-accent" />}
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">{service.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">{service.description}</p>
                  <div className="pt-6">
                    <Link href="/contact" className="inline-flex items-center font-semibold text-accent hover:text-accent-hover transition-colors">
                      Bu hizmet için teklif alın
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                </div>

                {/* Image Side */}
                <div className="flex-1 w-full relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border sm:shadow-lg relative">
                    <div
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url("${service.imageUrl || 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80'}")` }}
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Why Choose Us Banner */}
      <section className="bg-card border-t border-border py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">EndüstriPro Avantajı</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4 flex flex-col items-center">
              <div className="h-16 w-16 bg-background rounded-full flex items-center justify-center shadow border border-border">
                <ShieldCheck className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Ödün Vermeyen Güvenlik</h3>
              <p className="text-muted-foreground">Her proje aşaması için güvenli bir ortam sağlayan titiz güvenlik protokolleri.</p>
            </div>
            <div className="space-y-4 flex flex-col items-center">
              <div className="h-16 w-16 bg-background rounded-full flex items-center justify-center shadow border border-border">
                <Clock className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Zamanında Teslimat</h3>
              <p className="text-muted-foreground">Kaliteden ödün vermeden kritik teslim tarihlerine ulaşmak için hassas planlama.</p>
            </div>
            <div className="space-y-4 flex flex-col items-center">
              <div className="h-16 w-16 bg-background rounded-full flex items-center justify-center shadow border border-border">
                <CheckCircle2 className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Sertifikalı Kalite</h3>
              <p className="text-muted-foreground">Kalıcı endüstriyel yapılar için ISO sertifikalı süreçler ve yüksek düzeyde incelenmiş ustalar.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
