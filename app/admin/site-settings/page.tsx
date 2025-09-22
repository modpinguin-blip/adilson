"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Palette, Mail, Save, Settings, Share2, ImageIcon } from "lucide-react"

interface SiteSetting {
  id: string
  setting_key: string
  setting_value: string
  setting_type: string
  description: string
}

export default function SiteSettingsPage() {
  const [settings, setSettings] = useState<SiteSetting[]>([])
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase.from("site_settings").select("*").order("setting_key")

      if (error) throw error
      setSettings(data || [])

      const initialData: Record<string, string> = {}
      data?.forEach((setting) => {
        initialData[setting.setting_key] = setting.setting_value
      })
      setFormData(initialData)
    } catch (error) {
      console.error("Erro ao carregar configurações:", error)
      toast({
        title: "Erro",
        description: "Não foi possível carregar as configurações.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const saveAllSettings = async () => {
    try {
      setSaving(true)

      // Update each setting that has changed
      const updates = Object.entries(formData).map(([key, value]) => {
        return supabase.from("site_settings").update({ setting_value: value }).eq("setting_key", key)
      })

      const results = await Promise.all(updates)

      // Check for errors
      const hasError = results.some((result) => result.error)
      if (hasError) {
        throw new Error("Erro ao salvar algumas configurações")
      }

      // Update local state
      setSettings((prev) =>
        prev.map((setting) => ({
          ...setting,
          setting_value: formData[setting.setting_key] || setting.setting_value,
        })),
      )

      toast({
        title: "Sucesso",
        description: "Todas as configurações foram salvas com sucesso!",
      })
    } catch (error) {
      console.error("Erro ao salvar configurações:", error)
      toast({
        title: "Erro",
        description: "Não foi possível salvar as configurações.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const getSetting = (key: string) => {
    return formData[key] || ""
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configurações do Site</h1>
          <p className="text-muted-foreground">Personalize as configurações gerais do seu site</p>
        </div>
        <Button onClick={saveAllSettings} disabled={saving} className="flex items-center space-x-2">
          <Save className="w-4 h-4" />
          <span>{saving ? "Salvando..." : "Salvar Alterações"}</span>
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">Geral</TabsTrigger>
          <TabsTrigger value="branding">Logo & Marca</TabsTrigger>
          <TabsTrigger value="contact">Contato</TabsTrigger>
          <TabsTrigger value="social">Redes Sociais</TabsTrigger>
          <TabsTrigger value="appearance">Aparência</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Configurações Gerais</span>
              </CardTitle>
              <CardDescription>Configure informações básicas do site</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="site_title">Título do Site</Label>
                <Input
                  id="site_title"
                  value={getSetting("site_title")}
                  onChange={(e) => handleInputChange("site_title", e.target.value)}
                  placeholder="Terapias & Reiki"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="site_description">Descrição do Site</Label>
                <Textarea
                  id="site_description"
                  value={getSetting("site_description")}
                  onChange={(e) => handleInputChange("site_description", e.target.value)}
                  placeholder="Descrição que aparece no site"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="footer_description">Descrição do Rodapé</Label>
                <Textarea
                  id="footer_description"
                  value={getSetting("footer_description")}
                  onChange={(e) => handleInputChange("footer_description", e.target.value)}
                  placeholder="Descrição que aparece no rodapé do site"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ImageIcon className="w-5 h-5" />
                <span>Logo e Marca</span>
              </CardTitle>
              <CardDescription>Configure o logo e ícones do site</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="site_logo_text">Texto do Logo</Label>
                <Input
                  id="site_logo_text"
                  value={getSetting("site_logo_text")}
                  onChange={(e) => handleInputChange("site_logo_text", e.target.value)}
                  placeholder="Terapias & Reiki"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="site_logo_url">URL do Logo</Label>
                <Input
                  id="site_logo_url"
                  value={getSetting("site_logo_url")}
                  onChange={(e) => handleInputChange("site_logo_url", e.target.value)}
                  placeholder="https://exemplo.com/logo.png"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="site_favicon_url">URL do Favicon</Label>
                <Input
                  id="site_favicon_url"
                  value={getSetting("site_favicon_url")}
                  onChange={(e) => handleInputChange("site_favicon_url", e.target.value)}
                  placeholder="https://exemplo.com/favicon.ico"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Informações de Contato</span>
              </CardTitle>
              <CardDescription>Configure as informações de contato que aparecem no site</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact_email">Email de Contato</Label>
                <Input
                  id="contact_email"
                  value={getSetting("contact_email")}
                  onChange={(e) => handleInputChange("contact_email", e.target.value)}
                  placeholder="contato@exemplo.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_phone">Telefone</Label>
                <Input
                  id="contact_phone"
                  value={getSetting("contact_phone")}
                  onChange={(e) => handleInputChange("contact_phone", e.target.value)}
                  placeholder="(11) 99999-9999"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_address">Endereço</Label>
                <Input
                  id="contact_address"
                  value={getSetting("contact_address")}
                  onChange={(e) => handleInputChange("contact_address", e.target.value)}
                  placeholder="São Paulo, SP"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="business_hours">Horário de Atendimento</Label>
                <Textarea
                  id="business_hours"
                  value={getSetting("business_hours")}
                  onChange={(e) => handleInputChange("business_hours", e.target.value)}
                  placeholder="Segunda a Sexta: 9h às 18h"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="first_consultation_info">Informações da Primeira Consulta</Label>
                <Textarea
                  id="first_consultation_info"
                  value={getSetting("first_consultation_info")}
                  onChange={(e) => handleInputChange("first_consultation_info", e.target.value)}
                  placeholder="Informações sobre a primeira consulta"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Share2 className="w-5 h-5" />
                <span>Redes Sociais</span>
              </CardTitle>
              <CardDescription>Configure os links das redes sociais</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact_whatsapp">WhatsApp</Label>
                <Input
                  id="contact_whatsapp"
                  value={getSetting("contact_whatsapp")}
                  onChange={(e) => handleInputChange("contact_whatsapp", e.target.value)}
                  placeholder="5511999999999 ou https://wa.me/5511999999999"
                />
                <p className="text-sm text-muted-foreground">
                  Digite apenas o número (ex: 5511999999999) ou o link completo do WhatsApp
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_facebook">Facebook</Label>
                <Input
                  id="contact_facebook"
                  value={getSetting("contact_facebook")}
                  onChange={(e) => handleInputChange("contact_facebook", e.target.value)}
                  placeholder="https://facebook.com/seuperfil"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_instagram">Instagram</Label>
                <Input
                  id="contact_instagram"
                  value={getSetting("contact_instagram")}
                  onChange={(e) => handleInputChange("contact_instagram", e.target.value)}
                  placeholder="https://instagram.com/seuperfil"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="w-5 h-5" />
                <span>Cores e Tema</span>
              </CardTitle>
              <CardDescription>Personalize as cores do seu site</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="primary_color">Cor Primária</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="primary_color"
                    type="color"
                    value={getSetting("site_primary_color")}
                    onChange={(e) => handleInputChange("site_primary_color", e.target.value)}
                    className="w-16 h-10"
                  />
                  <Input
                    value={getSetting("site_primary_color")}
                    onChange={(e) => handleInputChange("site_primary_color", e.target.value)}
                    placeholder="#16a34a"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="secondary_color">Cor Secundária</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="secondary_color"
                    type="color"
                    value={getSetting("site_secondary_color")}
                    onChange={(e) => handleInputChange("site_secondary_color", e.target.value)}
                    className="w-16 h-10"
                  />
                  <Input
                    value={getSetting("site_secondary_color")}
                    onChange={(e) => handleInputChange("site_secondary_color", e.target.value)}
                    placeholder="#f0fdf4"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="background_image">Imagem de Fundo (URL)</Label>
                <Input
                  id="background_image"
                  value={getSetting("site_background_image")}
                  onChange={(e) => handleInputChange("site_background_image", e.target.value)}
                  placeholder="https://exemplo.com/imagem.jpg"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
