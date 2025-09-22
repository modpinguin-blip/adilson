"use client"

import type React from "react"
import Link from "next/link"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Heart } from "lucide-react"

interface Therapy {
  id: string
  title: string
  description: string
  detailed_description: string
  price: number
  duration_minutes: number
  is_active: boolean
  slug?: string
}

export default function TherapiesPage() {
  const [therapies, setTherapies] = useState<Therapy[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTherapy, setEditingTherapy] = useState<Therapy | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    detailed_description: "",
    price: "",
    duration_minutes: "",
    is_active: true,
    slug: "",
  })

  const supabase = createClient()

  useEffect(() => {
    fetchTherapies()
  }, [])

  const fetchTherapies = async () => {
    const { data, error } = await supabase.from("therapies").select("*").order("title")
    if (!error && data) {
      setTherapies(data)
    }
    setIsLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const slug = formData.slug || generateSlug(formData.title)

    const therapyData = {
      ...formData,
      slug,
      price: Number.parseFloat(formData.price),
      duration_minutes: Number.parseInt(formData.duration_minutes),
    }

    let error
    if (editingTherapy) {
      const { error: updateError } = await supabase.from("therapies").update(therapyData).eq("id", editingTherapy.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase.from("therapies").insert([therapyData])
      error = insertError
    }

    if (!error) {
      setIsDialogOpen(false)
      setEditingTherapy(null)
      setFormData({
        title: "",
        description: "",
        detailed_description: "",
        price: "",
        duration_minutes: "",
        is_active: true,
        slug: "",
      })
      fetchTherapies()
    }
    setIsLoading(false)
  }

  const handleEdit = (therapy: Therapy) => {
    setEditingTherapy(therapy)
    setFormData({
      title: therapy.title,
      description: therapy.description,
      detailed_description: therapy.detailed_description,
      price: therapy.price.toString(),
      duration_minutes: therapy.duration_minutes.toString(),
      is_active: therapy.is_active,
      slug: therapy.slug || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta terapia?")) {
      const { error } = await supabase.from("therapies").delete().eq("id", id)
      if (!error) {
        fetchTherapies()
      }
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value }

      if (field === "title" && typeof value === "string") {
        newData.slug = generateSlug(value)
      }

      return newData
    })
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "-")
      .trim()
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Terapias</h1>
          <p className="text-muted-foreground">Gerencie as terapias oferecidas</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Nova Terapia
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingTherapy ? "Editar Terapia" : "Nova Terapia"}</DialogTitle>
              <DialogDescription>
                {editingTherapy ? "Edite as informações da terapia" : "Adicione uma nova terapia ao seu site"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título *</Label>
                  <Input
                    id="title"
                    required
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">URL (Slug) *</Label>
                  <Input
                    id="slug"
                    required
                    value={formData.slug}
                    onChange={(e) => handleInputChange("slug", e.target.value)}
                    placeholder="url-da-terapia"
                  />
                  <p className="text-xs text-muted-foreground">
                    URL amigável para a página da terapia (gerada automaticamente)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Preço (R$) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                  />
                </div>
                <div className="space-y-2 flex items-center space-x-2 pt-8">
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => handleInputChange("is_active", checked)}
                  />
                  <Label htmlFor="is_active">Terapia ativa</Label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duração (minutos) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    required
                    value={formData.duration_minutes}
                    onChange={(e) => handleInputChange("duration_minutes", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição Breve *</Label>
                <Textarea
                  id="description"
                  required
                  rows={2}
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Descrição curta que aparece nos cards"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="detailed_description">Descrição Detalhada *</Label>
                <Textarea
                  id="detailed_description"
                  required
                  rows={4}
                  value={formData.detailed_description}
                  onChange={(e) => handleInputChange("detailed_description", e.target.value)}
                  placeholder="Descrição completa que aparece na página de terapias"
                />
                <p className="text-xs text-muted-foreground">
                  Para adicionar vídeos e conteúdo rico, use a seção{" "}
                  <Link href="/admin/therapy-details" className="text-primary hover:underline">
                    Detalhes das Terapias
                  </Link>
                </p>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false)
                    setEditingTherapy(null)
                  }}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
                  {isLoading ? "Salvando..." : editingTherapy ? "Salvar" : "Criar"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Therapies List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {therapies.map((therapy) => (
          <Card key={therapy.id} className="border-green-100">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{therapy.title}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          therapy.is_active ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {therapy.is_active ? "Ativa" : "Inativa"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(therapy)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(therapy.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm mb-4">{therapy.description}</CardDescription>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{therapy.duration_minutes} min</span>
                <span className="font-semibold text-primary">R$ {therapy.price.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {therapies.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Nenhuma terapia cadastrada</h3>
          <p className="text-muted-foreground mb-4">Comece adicionando sua primeira terapia.</p>
          <Button onClick={() => setIsDialogOpen(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Terapia
          </Button>
        </div>
      )}
    </div>
  )
}
