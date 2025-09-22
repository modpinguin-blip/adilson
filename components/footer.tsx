"use client"

import Link from "next/link"
import { Heart, Mail, Phone, MapPin, Clock, MessageCircle, Facebook, Instagram } from "lucide-react"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"

export function Footer() {
  const [settings, setSettings] = useState({
    contact_email: "contato@terapiasereiki.com",
    contact_phone: "(11) 99999-9999",
    contact_address: "São Paulo, SP",
    footer_description: "Promovendo bem-estar e equilíbrio através de terapias naturais e energia curativa do Reiki.",
    site_logo_text: "Terapias & Reiki",
    site_logo_url: "",
    business_hours: "Segunda a Sexta: 9h às 18h\nSábado: 9h às 14h",
    first_consultation_info:
      "Na primeira consulta, conversaremos sobre suas necessidades e objetivos para definir o melhor plano terapêutico para você.\n\nDuração: 90 minutos",
    contact_whatsapp: "",
    contact_facebook: "",
    contact_instagram: "",
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("site_settings")
      .select("setting_key, setting_value")
      .in("setting_key", [
        "contact_email",
        "contact_phone",
        "contact_address",
        "footer_description",
        "site_logo_text",
        "site_logo_url",
        "business_hours",
        "first_consultation_info",
        "contact_whatsapp",
        "contact_facebook",
        "contact_instagram",
      ])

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

  const getWhatsAppLink = (whatsapp: string) => {
    if (!whatsapp) return ""
    if (whatsapp.startsWith("http")) return whatsapp
    return `https://wa.me/${whatsapp.replace(/\D/g, "")}`
  }

  return (
    <footer className="bg-green-50 border-t border-green-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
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
            <p className="text-sm text-muted-foreground leading-relaxed">{settings.footer_description}</p>

            <div className="flex space-x-3">
              {settings.contact_whatsapp && (
                <Button asChild size="sm" variant="outline" className="p-2 bg-transparent">
                  <a href={getWhatsAppLink(settings.contact_whatsapp)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </Button>
              )}
              {settings.contact_facebook && (
                <Button asChild size="sm" variant="outline" className="p-2 bg-transparent">
                  <a href={settings.contact_facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-4 h-4" />
                  </a>
                </Button>
              )}
              {settings.contact_instagram && (
                <Button asChild size="sm" variant="outline" className="p-2 bg-transparent">
                  <a href={settings.contact_instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Links Rápidos</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Início
              </Link>
              <Link
                href="/terapias"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Terapias
              </Link>
              <Link href="/sobre" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Sobre
              </Link>
              <Link
                href="/vivencia-terapeutica"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Vivência Terapêutica
              </Link>
              <Link
                href="/contato"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Contato
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Informações de Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">{settings.contact_email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">{settings.contact_phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">{settings.contact_address}</span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="w-4 h-4 text-primary mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium">Horário de Atendimento</p>
                  {settings.business_hours.split("\n").map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Primeira Consulta</h3>
            <div className="text-sm text-muted-foreground leading-relaxed">
              {settings.first_consultation_info.split("\n").map((line, index) => (
                <p key={index} className={index > 0 ? "mt-2" : ""}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-green-200 mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 {settings.site_logo_text}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
