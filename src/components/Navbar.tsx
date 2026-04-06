"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

const navLinks = [
  { name: "Anasayfa", href: "/" },
  { name: "Hizmetler", href: "/services" },
  { name: "Projeler", href: "/projects" },
  { name: "Hakkımızda", href: "/about" },
  { name: "İletişim", href: "/contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-28 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <Image 
                src="/gaselogo.png" 
                alt="EndüstriPro Logo" 
                width={200} 
                height={200} 
                className="object-contain w-20 md:w-24 h-auto"
                priority
              />
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    pathname === link.href ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link href="/contact" className={buttonVariants({ variant: "default", size: "default" })}>Teklif Al</Link>
            </div>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-card hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <span className="sr-only">Ana menüyü aç</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-medium ${
                  pathname === link.href
                    ? "bg-card text-accent"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-2">
              <Link href="/contact" onClick={() => setIsOpen(false)} className={buttonVariants({ variant: "default", size: "default", className: "w-full" })}>Teklif Al</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
