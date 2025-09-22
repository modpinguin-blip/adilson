"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Save, User, BarChart3 } from "lucide-react"

interface AboutPageData {
  id: string
  therapist_name: string
  therapist_title: string
  therapist_photo: string
  bio_content: string
  years_experience: number
  clients_served: number
  specialties_count: number
  satisfaction_rate: number
  approach_title_1: string
  approach_content_1: string
  approach_title_2: string
  approach_content_2: string
}

export default function AboutEditorPage() {
  const [data, setData] = useState<AboutPageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    fetchAboutData()
  }, [])

  const fetchAboutData = async () => {
    try {
      const { data: aboutData, error } = await supabase.from("about_page_data").select("*").single()

      if (error && error.code !== "PGRST116") throw error

      if (aboutData) {
        setData(aboutData)
      } else {
        // Criar registro inicial se não existir
        const { data: newData, error: insertError } = await supabase
          .from("about_page_data")
          .insert({
            therapist_name: "Terapeuta Holística",
            therapist_title: "Especialista em Reiki e Terapias Naturais",
            bio_content: "Sou uma terapeuta dedicada ao bem-estar e crescimento pessoal...",
            years_experience: 10,
            clients_served: 500,
            specialties_count: 4,
            satisfaction_rate: 98,
            approach_title_1: "Cuidado Personalizado",
            approach_content_1: "Cada sessão é adaptada às suas necessidades específicas...",
            approach_title_2: "Visão Holística",
            approach_content_2: "Trabalho considerando o ser humano em sua totalidade...",
          })
          .select()
          .single()

        if (insertError) throw insertError
        setData(newData)
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error)
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados da página.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!data) return

    try {
      setSaving(true)
      const { error } = await supabase.from("about_page_data").update(data).eq("id", data.id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Dados da página 'Sobre' atualizados com sucesso!",
      })
    } catch (error) {
      console.error("Erro ao salvar dados:", error)
      toast({
        title: "Erro",
        description: "Não foi possível salvar os dados.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const updateField = (field: keyof AboutPageData, value: string | number) => {
    if (!data) return
    setData((prev) => (prev ? { ...prev, [field]: value } : null))
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>
  }

  if (!data) {
    return <div className="flex items-center justify-center h-64">Erro ao carregar dados</div>
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Editor da Página "Sobre"</h1>
          <p className="text-muted-foreground">Edite todas as informações da página sobre você</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="w-4 h-4 mr-2" />
          {saving ? "Salvando..." : "Salvar Alterações"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Informações Pessoais */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Informações Pessoais</span>
            </CardTitle>
            <CardDescription>Configure suas informações pessoais e profissionais</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="therapist_name">Nome</Label>
              <Input
                id="therapist_name"
                value={data.therapist_name}
                onChange={(e) => updateField("therapist_name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="therapist_title">Título Profissional</Label>
              <Input
                id="therapist_title"
                value={data.therapist_title}
                onChange={(e) => updateField("therapist_title", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="therapist_photo">Foto do Terapeuta (URL)</Label>
              <Input
                id="therapist_photo"
                value={data.therapist_photo}
                onChange={(e) => updateField("therapist_photo", e.target.value)}
                placeholder="https://exemplo.com/foto.jpg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio_content">Biografia</Label>
              <Textarea
                id="bio_content"
                value={data.bio_content}
                onChange={(e) => updateField("bio_content", e.target.value)}
                rows={6}
              />
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5" />
              <span>Estatísticas</span>
            </CardTitle>
            <CardDescription>Configure os números que aparecem na página sobre</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="years_experience">Anos de Experiência</Label>
              <Input
                id="years_experience"
                type="number"
                value={data.years_experience}
                onChange={(e) => updateField("years_experience", Number.parseInt(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clients_served">Clientes Atendidos</Label>
              <Input
                id="clients_served"
                type="number"
                value={data.clients_served}
                onChange={(e) => updateField("clients_served", Number.parseInt(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialties_count">Número de Especialidades</Label>
              <Input
                id="specialties_count"
                type="number"
                value={data.specialties_count}
                onChange={(e) => updateField("specialties_count", Number.parseInt(e.target.value) || 0)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="satisfaction_rate">Taxa de Satisfação (%)</Label>
              <Input
                id="satisfaction_rate"
                type="number"
                min="0"
                max="100"
                value={data.satisfaction_rate}
                onChange={(e) => updateField("satisfaction_rate", Number.parseInt(e.target.value) || 0)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Abordagem Terapêutica */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Abordagem Terapêutica</CardTitle>
            <CardDescription>Configure as duas seções da sua abordagem terapêutica</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Primeira Abordagem</h4>
                <div className="space-y-2">
                  <Label htmlFor="approach_title_1">Título</Label>
                  <Input
                    id="approach_title_1"
                    value={data.approach_title_1}
                    onChange={(e) => updateField("approach_title_1", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="approach_content_1">Conteúdo</Label>
                  <Textarea
                    id="approach_content_1"
                    value={data.approach_content_1}
                    onChange={(e) => updateField("approach_content_1", e.target.value)}
                    rows={4}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold">Segunda Abordagem</h4>
                <div className="space-y-2">
                  <Label htmlFor="approach_title_2">Título</Label>
                  <Input
                    id="approach_title_2"
                    value={data.approach_title_2}
                    onChange={(e) => updateField("approach_title_2", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="approach_content_2">Conteúdo</Label>
                  <Textarea
                    id="approach_content_2"
                    value={data.approach_content_2}
                    onChange={(e) => updateField("approach_content_2", e.target.value)}
                    rows={4}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
