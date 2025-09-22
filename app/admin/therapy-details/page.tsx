"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RichTextEditor } from "@/components/rich-text-editor"
import { Plus, Edit, Trash2, ExternalLink, Youtube } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Therapy {
  id: string
  title: string
  slug: string
}

interface TherapyDetail {
  id: string
  therapy_id: string
  detailed_content: string
  youtube_video_url: string
  external_link_url: string
  external_link_text: string
  therapy?: Therapy
}

export default function TherapyDetailsPage() {
  const [therapies, setTherapies] = useState<Therapy[]>([])
  const [therapyDetails, setTherapyDetails] = useState<TherapyDetail[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingDetail, setEditingDetail] = useState<TherapyDetail | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    therapy_id: "",
    detailed_content: "",
    youtube_video_url: "",
    external_link_url: "",
    external_link_text: "Saiba Mais",
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Buscar terapias
      const { data: therapiesData } = await supabase
        .from("therapies")
        .select("id, title, slug")
        .eq("is_active", true)
        .order("title")

      // Buscar detalhes das terapias
      const { data: detailsData } = await supabase
        .from("therapy_details")
        .select(`
          *,
          therapies (id, title, slug)
        `)
        .order("created_at", { ascending: false })

      setTherapies(therapiesData || [])
      setTherapyDetails(detailsData || [])
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao carregar dados",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (editingDetail) {
        // Atualizar
        const { error } = await supabase.from("therapy_details").update(formData).eq("id", editingDetail.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Detalhes da terapia atualizados com sucesso",
        })
      } else {
        // Criar novo
        const { error } = await supabase.from("therapy_details").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Detalhes da terapia criados com sucesso",
        })
      }

      resetForm()
      fetchData()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar detalhes da terapia",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (detail: TherapyDetail) => {
    setEditingDetail(detail)
    setFormData({
      therapy_id: detail.therapy_id,
      detailed_content: detail.detailed_content,
      youtube_video_url: detail.youtube_video_url,
      external_link_url: detail.external_link_url,
      external_link_text: detail.external_link_text,
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir estes detalhes?")) return

    try {
      const { error } = await supabase.from("therapy_details").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Detalhes da terapia excluídos com sucesso",
      })
      fetchData()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao excluir detalhes da terapia",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      therapy_id: "",
      detailed_content: "",
      youtube_video_url: "",
      external_link_url: "",
      external_link_text: "Saiba Mais",
    })
    setEditingDetail(null)
    setIsModalOpen(false)
  }

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Detalhes das Terapias</h1>
          <p className="text-muted-foreground">Gerencie conteúdo detalhado, vídeos e links das terapias</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Detalhes
        </Button>
      </div>

      {/* Lista de Detalhes */}
      <div className="grid gap-6">
        {therapyDetails.map((detail) => (
          <Card key={detail.id} className="border-green-100">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">{detail.therapy?.title}</CardTitle>
                  <CardDescription>
                    {detail.youtube_video_url && (
                      <span className="inline-flex items-center mr-4">
                        <Youtube className="w-4 h-4 mr-1" />
                        Vídeo
                      </span>
                    )}
                    {detail.external_link_url && (
                      <span className="inline-flex items-center">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Link Externo
                      </span>
                    )}
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(detail)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(detail.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            {detail.detailed_content && (
              <CardContent>
                <div
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: detail.detailed_content.substring(0, 200) + "..." }}
                />
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Modal de Edição */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{editingDetail ? "Editar" : "Adicionar"} Detalhes da Terapia</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="therapy_id">Terapia</Label>
                  <Select
                    value={formData.therapy_id}
                    onValueChange={(value) => setFormData({ ...formData, therapy_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma terapia" />
                    </SelectTrigger>
                    <SelectContent>
                      {therapies.map((therapy) => (
                        <SelectItem key={therapy.id} value={therapy.id}>
                          {therapy.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="detailed_content">Conteúdo Detalhado</Label>
                  <RichTextEditor
                    value={formData.detailed_content}
                    onChange={(value) => setFormData({ ...formData, detailed_content: value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="youtube_video_url">URL do Vídeo YouTube</Label>
                  <Input
                    id="youtube_video_url"
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formData.youtube_video_url}
                    onChange={(e) => setFormData({ ...formData, youtube_video_url: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="external_link_url">Link Externo</Label>
                  <Input
                    id="external_link_url"
                    type="url"
                    placeholder="https://exemplo.com"
                    value={formData.external_link_url}
                    onChange={(e) => setFormData({ ...formData, external_link_url: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="external_link_text">Texto do Link Externo</Label>
                  <Input
                    id="external_link_text"
                    placeholder="Saiba Mais"
                    value={formData.external_link_text}
                    onChange={(e) => setFormData({ ...formData, external_link_text: e.target.value })}
                  />
                </div>

                <div className="flex items-center space-x-4">
                  <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
                    {isLoading ? "Salvando..." : editingDetail ? "Atualizar" : "Criar"}
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
