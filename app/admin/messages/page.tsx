"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MessageSquare, Mail, Phone, Calendar, Eye, Trash2 } from "lucide-react"

interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string
  message: string
  therapy_interest: string
  is_read: boolean
  created_at: string
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
    if (!error && data) {
      setMessages(data)
    }
    setIsLoading(false)
  }

  const markAsRead = async (id: string) => {
    const { error } = await supabase.from("contact_messages").update({ is_read: true }).eq("id", id)
    if (!error) {
      setMessages((prev) => prev.map((msg) => (msg.id === id ? { ...msg, is_read: true } : msg)))
    }
  }

  const handleViewMessage = (message: ContactMessage) => {
    setSelectedMessage(message)
    setIsDialogOpen(true)
    if (!message.is_read) {
      markAsRead(message.id)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta mensagem?")) {
      const { error } = await supabase.from("contact_messages").delete().eq("id", id)
      if (!error) {
        setMessages((prev) => prev.filter((msg) => msg.id !== id))
      }
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const unreadCount = messages.filter((msg) => !msg.is_read).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mensagens de Contato</h1>
          <p className="text-muted-foreground">
            Gerencie as mensagens recebidas através do formulário de contato
            {unreadCount > 0 && (
              <Badge variant="secondary" className="ml-2 bg-orange-100 text-orange-600">
                {unreadCount} não lida{unreadCount > 1 ? "s" : ""}
              </Badge>
            )}
          </p>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.map((message) => (
          <Card
            key={message.id}
            className={`border-green-100 cursor-pointer transition-all hover:shadow-md ${
              !message.is_read ? "bg-orange-50 border-orange-200" : ""
            }`}
            onClick={() => handleViewMessage(message)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{message.name}</h3>
                      {!message.is_read && (
                        <Badge variant="secondary" className="bg-orange-100 text-orange-600">
                          Nova
                        </Badge>
                      )}
                      {message.therapy_interest && (
                        <Badge variant="outline" className="text-primary border-primary">
                          {message.therapy_interest}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <Mail className="w-4 h-4" />
                        <span>{message.email}</span>
                      </div>
                      {message.phone && (
                        <div className="flex items-center space-x-1">
                          <Phone className="w-4 h-4" />
                          <span>{message.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(message.created_at)}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground line-clamp-2">{message.message}</p>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleViewMessage(message)
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(message.id)
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {messages.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Nenhuma mensagem recebida</h3>
          <p className="text-muted-foreground">
            As mensagens enviadas através do formulário de contato aparecerão aqui.
          </p>
        </div>
      )}

      {/* Message Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>Mensagem de {selectedMessage?.name}</span>
            </DialogTitle>
            <DialogDescription>
              Recebida em {selectedMessage && formatDate(selectedMessage.created_at)}
            </DialogDescription>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-green-50 rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Email:</span>
                  </div>
                  <p className="text-sm text-muted-foreground ml-6">{selectedMessage.email}</p>
                </div>
                {selectedMessage.phone && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">Telefone:</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">{selectedMessage.phone}</p>
                  </div>
                )}
                {selectedMessage.therapy_interest && (
                  <div className="space-y-2 md:col-span-2">
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">Interesse em:</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">{selectedMessage.therapy_interest}</p>
                  </div>
                )}
              </div>

              {/* Message Content */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Mensagem:</h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline" asChild>
                  <a href={`mailto:${selectedMessage.email}?subject=Re: Sua mensagem sobre terapias`}>
                    <Mail className="w-4 h-4 mr-2" />
                    Responder por Email
                  </a>
                </Button>
                {selectedMessage.phone && (
                  <Button variant="outline" asChild>
                    <a href={`tel:${selectedMessage.phone}`}>
                      <Phone className="w-4 h-4 mr-2" />
                      Ligar
                    </a>
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
