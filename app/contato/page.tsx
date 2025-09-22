"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, CheckCircle, MessageCircle, Facebook, Instagram } from "lucide-react"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    therapy_interest: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [settings, setSettings] = useState({
    contact_email: "contato@terapiasereiki.com",
    contact_phone: "(11) 99999-9999",
    contact_address: "São Paulo, SP",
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const { error } = await supabase.from("contact_messages").insert([formData])

      if (error) throw error

      setIsSuccess(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        therapy_interest: "",
        message: "",
      })
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Ocorreu um erro ao enviar a mensagem")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <Card className="border-green-100">
                <CardContent className="pt-12 pb-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Mensagem Enviada com Sucesso!</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Obrigada pelo seu contato! Receberei sua mensagem e entrarei em contato em breve para agendar sua
                    consulta ou esclarecer suas dúvidas.
                  </p>
                  <Button onClick={() => setIsSuccess(false)} className="bg-primary hover:bg-primary/90">
                    Enviar Nova Mensagem
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Entre em Contato</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Estou aqui para ajudá-lo em sua jornada de bem-estar. Agende sua consulta ou esclareça suas dúvidas.
            </p>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Formulário */}
            <div>
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle className="text-2xl">Envie uma Mensagem</CardTitle>
                  <CardDescription>Preencha o formulário abaixo e entrarei em contato em breve.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nome Completo *</Label>
                        <Input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          className="border-green-200 focus:border-primary"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="border-green-200 focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className="border-green-200 focus:border-primary"
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="therapy">Terapia de Interesse</Label>
                        <Select
                          value={formData.therapy_interest}
                          onValueChange={(value) => handleInputChange("therapy_interest", value)}
                        >
                          <SelectTrigger className="border-green-200 focus:border-primary">
                            <SelectValue placeholder="Selecione uma terapia" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="reiki">Reiki</SelectItem>
                            <SelectItem value="terapia-holistica">Terapia Holística</SelectItem>
                            <SelectItem value="aromaterapia">Aromaterapia</SelectItem>
                            <SelectItem value="cristaloterapia">Cristaloterapia</SelectItem>
                            <SelectItem value="outras">Outras</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensagem *</Label>
                      <Textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="border-green-200 focus:border-primary resize-none"
                        placeholder="Conte-me um pouco sobre o que você está buscando..."
                      />
                    </div>

                    {error && <div className="text-sm text-destructive bg-red-50 p-3 rounded-md">{error}</div>}

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                      {isLoading ? "Enviando..." : "Enviar Mensagem"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Informações de Contato */}
            <div className="space-y-8">
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle className="text-xl">Informações de Contato</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Email</h4>
                      <p className="text-muted-foreground">{settings.contact_email}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Telefone</h4>
                      <p className="text-muted-foreground">{settings.contact_phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Localização</h4>
                      <p className="text-muted-foreground">{settings.contact_address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Horário de Atendimento</h4>
                      {settings.business_hours.split("\n").map((line, index) => (
                        <p key={index} className="text-muted-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  {(settings.contact_whatsapp || settings.contact_facebook || settings.contact_instagram) && (
                    <div className="pt-4 border-t border-green-100">
                      <h4 className="font-semibold text-foreground mb-3">Redes Sociais</h4>
                      <div className="flex space-x-3">
                        {settings.contact_whatsapp && (
                          <Button asChild size="sm" variant="outline" className="p-2 bg-transparent">
                            <a
                              href={getWhatsAppLink(settings.contact_whatsapp)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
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
                  )}
                </CardContent>
              </Card>

              <Card className="border-green-100 bg-green-50">
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-foreground mb-3">Primeira Consulta</h4>
                  {settings.first_consultation_info.split("\n").map((line, index) => (
                    <p
                      key={index}
                      className={`text-sm leading-relaxed ${index === 0 ? "text-muted-foreground mb-4" : index === 1 ? "text-sm font-semibold text-primary" : "text-muted-foreground"}`}
                    >
                      {line}
                    </p>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
