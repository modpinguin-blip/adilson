"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, ImageIcon, Eye, EyeOff } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Banner {
  id: string
  title: string
  subtitle: string | null
  image_url: string
  button_text: string | null
  button_link: string | null
  position: "hero" | "middle" | "bottom"
  is_active: boolean
  display_order: number
  created_at: string
}

export default function BannersPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null)
  const { toast } = useToast()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image_url: "",
    button_text: "",
    button_link: "",
    position: "middle" as const,
    is_active: true,
    display_order: 0,
  })

  useEffect(() => {
    fetchBanners()
  }, [])

  const fetchBanners = async () => {
    try {
      const { data, error } = await supabase.from("banners").select("*").order("display_order", { ascending: true })

      if (error) throw error
      setBanners(data || [])
    } catch (error) {
      console.error("Erro ao buscar banners:", error)
      toast({
        title: "Erro",
        description: "Não foi possível carregar os banners.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (editingBanner) {
        const { error } = await supabase
          .from("banners")
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq("id", editingBanner.id)

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Banner atualizado com sucesso!",
        })
      } else {
        const { error } = await supabase.from("banners").insert([formData])

        if (error) throw error

        toast({
          title: "Sucesso",
          description: "Banner criado com sucesso!",
        })
      }

      setIsDialogOpen(false)
      resetForm()
      fetchBanners()
    } catch (error) {
      console.error("Erro ao salvar banner:", error)
      toast({
        title: "Erro",
        description: "Não foi possível salvar o banner.",
        variant: "destructive",
      })
    }
  }

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner)
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle || "",
      image_url: banner.image_url,
      button_text: banner.button_text || "",
      button_link: banner.button_link || "",
      position: banner.position,
      is_active: banner.is_active,
      display_order: banner.display_order,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este banner?")) return

    try {
      const { error } = await supabase.from("banners").delete().eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: "Banner excluído com sucesso!",
      })

      fetchBanners()
    } catch (error) {
      console.error("Erro ao excluir banner:", error)
      toast({
        title: "Erro",
        description: "Não foi possível excluir o banner.",
        variant: "destructive",
      })
    }
  }

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      const { error } = await supabase.from("banners").update({ is_active: !isActive }).eq("id", id)

      if (error) throw error

      toast({
        title: "Sucesso",
        description: `Banner ${!isActive ? "ativado" : "desativado"} com sucesso!`,
      })

      fetchBanners()
    } catch (error) {
      console.error("Erro ao alterar status:", error)
      toast({
        title: "Erro",
        description: "Não foi possível alterar o status do banner.",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      subtitle: "",
      image_url: "",
      button_text: "",
      button_link: "",
      position: "middle",
      is_active: true,
      display_order: 0,
    })
    setEditingBanner(null)
  }

  const getPositionLabel = (position: string) => {
    switch (position) {
      case "hero":
        return "Hero (Topo)"
      case "middle":
        return "Meio da Página"
      case "bottom":
        return "Final da Página"
      default:
        return position
    }
  }

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Banners</h1>
          <p className="text-muted-foreground">Gerencie os banners com imagens do seu site</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Novo Banner
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingBanner ? "Editar Banner" : "Novo Banner"}</DialogTitle>
              <DialogDescription>
                {editingBanner ? "Edite as informações do banner." : "Crie um novo banner para o site."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Posição</Label>
                  <Select
                    value={formData.position}
                    onValueChange={(value: any) => setFormData({ ...formData, position: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hero">Hero (Topo)</SelectItem>
                      <SelectItem value="middle">Meio da Página</SelectItem>
                      <SelectItem value="bottom">Final da Página</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtítulo</Label>
                <Input
                  id="subtitle"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image_url">URL da Imagem *</Label>
                <Input
                  id="image_url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="/sua-imagem.jpg"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="button_text">Texto do Botão</Label>
                  <Input
                    id="button_text"
                    value={formData.button_text}
                    onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="button_link">Link do Botão</Label>
                  <Input
                    id="button_link"
                    value={formData.button_link}
                    onChange={(e) => setFormData({ ...formData, button_link: e.target.value })}
                    placeholder="/contato"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                  />
                  <Label htmlFor="is_active">Ativo</Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="display_order">Ordem de Exibição</Label>
                  <Input
                    id="display_order"
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: Number.parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-primary hover:bg-primary/90">
                  {editingBanner ? "Atualizar" : "Criar"} Banner
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Banners List */}
      <div className="grid gap-6">
        {banners.length === 0 ? (
          <Card className="border-green-100">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <ImageIcon className="w-12 h-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum banner encontrado</h3>
              <p className="text-muted-foreground text-center mb-4">
                Crie seu primeiro banner para adicionar imagens atrativas ao site.
              </p>
            </CardContent>
          </Card>
        ) : (
          banners.map((banner) => (
            <Card key={banner.id} className="border-green-100">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{banner.title}</h3>
                      <Badge variant={banner.is_active ? "default" : "secondary"}>
                        {banner.is_active ? "Ativo" : "Inativo"}
                      </Badge>
                      <Badge variant="outline">{getPositionLabel(banner.position)}</Badge>
                    </div>
                    {banner.subtitle && <p className="text-muted-foreground mb-2">{banner.subtitle}</p>}
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Ordem: {banner.display_order}</span>
                      {banner.button_text && <span>Botão: "{banner.button_text}"</span>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => toggleActive(banner.id, banner.is_active)}>
                      {banner.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(banner)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(banner.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                {banner.image_url && (
                  <div className="mt-4">
                    <img
                      src={banner.image_url || "/placeholder.svg"}
                      alt={banner.title}
                      className="w-full h-32 object-cover rounded-lg border border-green-100"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
