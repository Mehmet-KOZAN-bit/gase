import { Metadata } from "next"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { ArrowRight, Factory, Flame, Building2, Wrench, ShieldCheck, CheckCircle2, Clock } from "lucide-react"
import { AnimatedSection } from "@/components/AnimatedSection"
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"

export const metadata: Metadata = {
  title: "EndüstriPro | Endüstriyel Boru Montajı ve Kaynak Çözümleri",
  description: "Büyük ölçekli projeler için güvenilir, sertifikalı ve deneyimli ekip.",
}

const IconMap: Record<string, any> = {
  "Factory": <Factory className="h-10 w-10 text-accent" />,
  "Flame": <Flame className="h-10 w-10 text-accent" />,
  "Building2": <Building2 className="h-10 w-10 text-accent" />,
  "Wrench": <Wrench className="h-10 w-10 text-accent" />
}

export default async function HomePage() {
  const settingsSnap = await getDocs(collection(db, 'settings'))
  const settings = settingsSnap.empty ? null : settingsSnap.docs[0].data()

  const servicesQuery = query(collection(db, 'services'), limit(4))
  const servicesSnap = await getDocs(servicesQuery)
  const dbServices = servicesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))

  const projectsQuery = query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(3))
  const projectsSnap = await getDocs(projectsQuery)
  const dbProjects = projectsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 mix-blend-multiply z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent z-20"></div>
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80")' }}
          />
        </div>

        {/* Hero Content */}
        <div className="container relative z-30 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
              <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
              Öncü Endüstriyel Yükleniciler
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]" 
              dangerouslySetInnerHTML={{ __html: settings?.heroTitle?.replace("&", "&amp;") || "Endüstriyel Boru Montajı & Kaynak Çözümleri" }}
            />
            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              {settings?.heroSubtitle || "Büyük ölçekli projeler için güvenilir, sertifikalı ve deneyimli ekip."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/contact" className={buttonVariants({ size: "lg", className: "h-14 px-8 text-base shadow-lg shadow-accent/20" })}>
                Teklif Al
              </Link>
              <Link href="/projects" className={buttonVariants({ variant: "outline", size: "lg", className: "h-14 px-8 text-base border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm" })}>
                Projelerimizi İncele
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-32 bg-background relative z-20 -mt-10 rounded-t-[2.5rem] border-t border-border">
        <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Temel <span className="text-accent">Hizmetlerimiz</span></h2>
              <p className="text-muted-foreground text-lg">Endüstri, ticaret ve üretim sektörleri için kapsamlı çözümler.</p>
            </div>
            <Link href="/services" className="inline-flex items-center font-medium text-foreground hover:text-accent transition-colors group pb-1">
              Tüm Hizmetler <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dbServices.map((service: any, index: number) => (
              <div key={index} className="group bg-card rounded-2xl border border-border p-8 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-background border border-border group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                  {IconMap[service.iconName] || <Factory className="h-10 w-10 text-accent" />}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-semibold text-accent group-hover:text-accent-hover transition-colors">
                  Daha fazla bilgi <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-card border-y border-border">
        <AnimatedSection direction="none" className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-border relative">
                <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10"></div>
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80")' }}
                />
              </div>
              
              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -right-8 bg-background border border-border p-6 rounded-2xl shadow-xl hidden md:block animate-in slide-in-from-bottom-8 duration-1000 delay-300">
                <div className="flex items-center gap-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <ShieldCheck className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-foreground">15+</div>
                    <div className="text-sm font-medium text-muted-foreground">Yıllık Tecrübe</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Neden <span className="text-accent">EndüstriPro?</span></h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Her projeye eşsiz bir uzmanlık katıyoruz. Güvenlik, hassasiyet ve verimliliğe olan bağlılığımız, endüstriyel yapısal fiziksel ihtiyaçlarınızın karşılanmasını ve aşılmasını sağlar.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 rounded-full p-1.5 h-8 w-8 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg mb-1">Deneyimli Ekip</h4>
                    <p className="text-muted-foreground text-sm">Yüksek eğitimli ve deneyimli profesyoneller.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 rounded-full p-1.5 h-8 w-8 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg mb-1">Sertifikalı İşçilik</h4>
                    <p className="text-muted-foreground text-sm">ISO ve ASME standartlarına kesinlikle uyuyoruz.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 rounded-full p-1.5 h-8 w-8 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg mb-1">Zamanında Teslimat</h4>
                    <p className="text-muted-foreground text-sm">Titiz planlama, sıfır gecikmeyi garanti eder.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 bg-accent/10 rounded-full p-1.5 h-8 w-8 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg mb-1">Yüksek Güvenlik Standartları</h4>
                    <p className="text-muted-foreground text-sm">Sıfır kaza, sürekli prensibimizdir.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/about" className={buttonVariants({ size: "lg", className: "mt-4" })}>
                Tarihçemizi Keşfedin
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Mini Gallery */}
      <section className="py-20 bg-background">
        <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Son <span className="text-accent">Projelerimiz</span></h2>
            <p className="text-lg text-muted-foreground">Ülke çapındaki son endüstriyel başarılarımıza kısa bir bakış.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dbProjects.map((project: any, idx: number) => (
              <div key={project.id} className={`group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-accent/40 ${idx === 1 ? 'md:translate-y-8' : ''}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url("${project.imageUrl || 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&q=80'}")` }}
                />
                <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform">
                  <div className="bg-accent text-white text-xs font-bold px-3 py-1 rounded inline-block mb-3">{project.category}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <Link href="/projects" className="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white pb-1 border-b border-white/30">
                    Örnek Olay İncelemesi <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16 md:mt-24">
            <Link href="/projects" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Tüm Projeleri Gör
            </Link>
          </div>
        </AnimatedSection>
      </section>
      
      {/* Testimonials */}
      <section className="py-20 bg-card border-t border-border">
        <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Müşteri <span className="text-accent">Referansları</span></h2>
            <p className="text-lg text-muted-foreground">Sadece bizim sözümüze güvenmeyin. İşte endüstri ortaklarımızın söyledikleri.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm">
              <div className="flex text-accent mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"EndüstriPro'nun çelik konstrüksiyon ekibi olağanüstüydü. Depo tesisimizi planlanandan bir hafta önce mükemmel bir şekilde tamamladılar."</p>
              <div>
                <div className="font-bold text-foreground">Robert Jenkins</div>
                <div className="text-sm text-muted-foreground">Operasyon Direktörü, LogisticsHub</div>
              </div>
            </div>
            
            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm relative -translate-y-2 border-accent/30 hidden md:block">
              <div className="flex text-accent mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"Kaynak kaliteleri rakipsiz. Yüksek basınçlı kimyasal ortamlarda taviz veremezsiniz ve EndüstriPro mutlak mükemmelliği sunuyor."</p>
              <div>
                <div className="font-bold text-foreground">Sarah Thompson</div>
                <div className="text-sm text-muted-foreground">Başmühendis, ChemCorp</div>
              </div>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm">
              <div className="flex text-accent mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic">"Kusursuz bir güvenlik sicili ve doğalgaz genişletme projemizde inanılmaz bir boru montaj işi çıkardılar. Kesinlikle tekrar çalışacağız."</p>
              <div>
                <div className="font-bold text-foreground">David Chen</div>
                <div className="text-sm text-muted-foreground">Proje Yöneticisi, National Energy</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* CTA Bottom */}
      <section className="bg-accent/10 border-t border-accent/20 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <AnimatedSection direction="up" className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-foreground">Ücretsiz danışmanlık için hemen iletişime geçin</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Bize bir sonraki projenizden bahsedin. Uzmanlarımız gereksinimlerinizi incelemek ve rekabetçi bir fiyat teklifi sunmak için hazırdır.
          </p>
          <Link href="/contact" className={buttonVariants({ size: "lg", className: "h-14 px-10 text-lg shadow-xl shadow-accent/20 group" })}>
            Uzmanlarımızla Görüşün
            <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </section>

    </div>
  )
}
