"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Heart } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [settings, setSettings] = useState({
    site_logo_text: "Terapias & Reiki",
    site_logo_url: "",
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("site_settings")
      .select("setting_key, setting_value")
      .in("setting_key", ["site_logo_text", "site_logo_url"])

    if (data) {
      const settingsObj = data.reduce(
        (acc, item) => ({
          ...acc,
          [item.setting_key]: item.setting_value,
        }),
        {},
      )
      setSettings((prev) => ({ ...prev, ...settingsObj }))
    }
  }

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            {settings.site_logo_url ? (
              <img src={settings.site_logo_url || "/placeholder.svg"} alt="Logo" className="w-8 h-8 object-contain" />
            ) : (
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
            )}
            <span className="text-xl font-bold text-primary">{settings.site_logo_text}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Início
            </Link>
            <Link href="/terapias" className="text-foreground hover:text-primary transition-colors">
              Terapias
            </Link>
            <Link href="/vivencia-terapeutica" className="text-foreground hover:text-primary transition-colors">
              Vivência Terapêutica
            </Link>
            <Link href="/sobre" className="text-foreground hover:text-primary transition-colors">
              Sobre
            </Link>
            <Link href="/contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/contato">Agendar Consulta</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-green-100 pt-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link
                href="/terapias"
                className="text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Terapias
              </Link>
              <Link
                href="/vivencia-terapeutica"
                className="text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Vivência Terapêutica
              </Link>
              <Link
                href="/sobre"
                className="text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
              <Link
                href="/contato"
                className="text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </Link>
              <Button asChild className="bg-primary hover:bg-primary/90 w-fit">
                <Link href="/contato" onClick={() => setIsMenuOpen(false)}>
                  Agendar Consulta
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
