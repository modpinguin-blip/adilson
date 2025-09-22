"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Edit, Trash2, Star } from "lucide-react"

interface Testimonial {
  id: string
  client_name: string
  content: string
  therapy_type: string
  rating: number
  is_published: boolean
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)
  const [formData, setFormData] = useState({
    client_name: "",
    content: "",
    therapy_type: "",
    rating: "5",
    is_published: true,
  })

  const supabase = createClient()

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    const { data, error } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false })
    if (!error && data) {
      setTestimonials(data)
    }
    setIsLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const testimonialData = {
      ...formData,
      rating: Number.parseInt(formData.rating),
    }

    let error
    if (editingTestimonial) {
      const { error: updateError } = await supabase
        .from("testimonials")
        .update(testimonialData)
        .eq("id", editingTestimonial.id)
      error = updateError
    } else {
      const { error: insertError } = await supabase.from("testimonials").insert([testimonialData])
      error = insertError
    }

    if (!error) {
      setIsDialogOpen(false)
      setEditingTestimonial(null)
      setFormData({
        client_name: "",
        content: "",
        therapy_type: "",
        rating: "5",
        is_published: true,
      })
      fetchTestimonials()
    }
    setIsLoading(false)
  }

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial)
    setFormData({
      client_name: testimonial.client_name,
      content: testimonial.content,
      therapy_type: testimonial.therapy_type,
      rating: testimonial.rating.toString(),
      is_published: testimonial.is_published,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir este depoimento?")) {
      const { error } = await supabase.from("testimonials").delete().eq("id", id)
      if (!error) {
        fetchTestimonials()
      }
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Depoimentos</h1>
          <p className="text-muted-foreground">Gerencie os depoimentos dos seus clientes</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Novo Depoimento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingTestimonial ? "Editar Depoimento" : "Novo Depoimento"}</DialogTitle>
              <DialogDescription>
                {editingTestimonial ? "Edite as informações do depoimento" : "Adicione um novo depoimento de cliente"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="client_name">Nome do Cliente *</Label>
                  <Input
                    id="client_name"
                    required
                    value={formData.client_name}
                    onChange={(e) => handleInputChange("client_name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="therapy_type">Tipo de Terapia</Label>
                  <Select
                    value={formData.therapy_type}
                    onValueChange={(value) => handleInputChange("therapy_type", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma terapia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Reiki">Reiki</SelectItem>
                      <SelectItem value="Terapia Holística">Terapia Holística</SelectItem>
                      <SelectItem value="Aromaterapia">Aromaterapia</SelectItem>
                      <SelectItem value="Cristaloterapia">Cristaloterapia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rating">Avaliação *</Label>
                  <Select value={formData.rating} onValueChange={(value) => handleInputChange("rating", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 estrelas</SelectItem>
                      <SelectItem value="4">4 estrelas</SelectItem>
                      <SelectItem value="3">3 estrelas</SelectItem>
                      <SelectItem value="2">2 estrelas</SelectItem>
                      <SelectItem value="1">1 estrela</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 flex items-center space-x-2 pt-8">
                  <Switch
                    id="is_published"
                    checked={formData.is_published}
                    onCheckedChange={(checked) => handleInputChange("is_published", checked)}
                  />
                  <Label htmlFor="is_published">Depoimento publicado</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Depoimento *</Label>
                <Textarea
                  id="content"
                  required
                  rows={4}
                  value={formData.content}
                  onChange={(e) => handleInputChange("content", e.target.value)}
                  placeholder="Escreva o depoimento do cliente..."
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false)
                    setEditingTestimonial(null)
                  }}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
                  {isLoading ? "Salvando..." : editingTestimonial ? "Salvar" : "Criar"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="border-green-100">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{testimonial.client_name}</CardTitle>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex">{renderStars(testimonial.rating)}</div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        testimonial.is_published ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {testimonial.is_published ? "Publicado" : "Rascunho"}
                    </span>
                  </div>
                  {testimonial.therapy_type && (
                    <p className="text-sm text-muted-foreground mt-1">{testimonial.therapy_type}</p>
                  )}
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(testimonial)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(testimonial.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm leading-relaxed">"{testimonial.content}"</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {testimonials.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum depoimento cadastrado</h3>
          <p className="text-muted-foreground mb-4">Comece adicionando o primeiro depoimento de cliente.</p>
          <Button onClick={() => setIsDialogOpen(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Depoimento
          </Button>
        </div>
      )}
    </div>
  )
}
