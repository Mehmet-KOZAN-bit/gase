import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image 
                src="/gaselogo.png" 
                alt="EndüstriPro Logo" 
                width={200} 
                height={200} 
                className="object-contain w-20 md:w-28 h-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              2005'ten beri büyük ölçekli projeler için birinci sınıf endüstriyel boru montajı, kaynak hizmetleri ve çelik konstrüksiyon çözümleri sunuyoruz.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Hizmetler</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-accent transition-colors">Boru Montajı</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Profesyonel Kaynak</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Çelik Konstrüksiyon</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Bakım ve Onarım</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Kurumsal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-accent transition-colors">Hakkımızda</Link></li>
              <li><Link href="/projects" className="hover:text-accent transition-colors">Projelerimiz</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">İletişim</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">İletişim</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent flex-shrink-0" />
                <span>123 Endüstri Caddesi, İş Merkezi</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent flex-shrink-0" />
                <span>+90 (555) 123 4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                <span>info@endustripro.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} EndüstriPro. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-accent transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-accent transition-colors">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
