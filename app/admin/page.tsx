import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Heart, MessageSquare, Star } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Buscar estatísticas
  const [
    { count: therapiesCount },
    { count: pagesCount },
    { count: messagesCount },
    { count: testimonialsCount },
    { count: unreadMessagesCount },
  ] = await Promise.all([
    supabase.from("therapies").select("*", { count: "exact", head: true }),
    supabase.from("pages").select("*", { count: "exact", head: true }),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }),
    supabase.from("testimonials").select("*", { count: "exact", head: true }),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("is_read", false),
  ])

  // Buscar mensagens recentes
  const { data: recentMessages } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5)

  const stats = [
    {
      name: "Terapias",
      value: therapiesCount || 0,
      icon: Heart,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "Páginas",
      value: pagesCount || 0,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Mensagens",
      value: messagesCount || 0,
      icon: MessageSquare,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "Depoimentos",
      value: testimonialsCount || 0,
      icon: Star,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do seu site de terapias</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-green-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alertas */}
      {unreadMessagesCount && unreadMessagesCount > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Novas Mensagens</h3>
                <p className="text-sm text-muted-foreground">
                  Você tem {unreadMessagesCount} mensagem{unreadMessagesCount > 1 ? "s" : ""} não lida
                  {unreadMessagesCount > 1 ? "s" : ""}.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mensagens Recentes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-green-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>Mensagens Recentes</span>
            </CardTitle>
            <CardDescription>Últimas mensagens de contato recebidas</CardDescription>
          </CardHeader>
          <CardContent>
            {recentMessages && recentMessages.length > 0 ? (
              <div className="space-y-4">
                {recentMessages.map((message) => (
                  <div key={message.id} className="flex items-start space-x-3 p-3 rounded-lg bg-green-50">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-primary">{message.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-foreground truncate">{message.name}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            message.is_read ? "bg-gray-100 text-gray-600" : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          {message.is_read ? "Lida" : "Nova"}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{message.email}</p>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{message.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(message.created_at).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhuma mensagem recente.</p>
            )}
          </CardContent>
        </Card>

        {/* Ações Rápidas */}
        <Card className="border-green-100">
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Acesso rápido às principais funcionalidades</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin/therapies"
                className="flex flex-col items-center p-4 rounded-lg border border-green-100 hover:bg-green-50 transition-colors"
              >
                <Heart className="w-8 h-8 text-primary mb-2" />
                <span className="text-sm font-medium text-foreground">Gerenciar Terapias</span>
              </a>
              <a
                href="/admin/pages"
                className="flex flex-col items-center p-4 rounded-lg border border-green-100 hover:bg-green-50 transition-colors"
              >
                <FileText className="w-8 h-8 text-primary mb-2" />
                <span className="text-sm font-medium text-foreground">Editar Páginas</span>
              </a>
              <a
                href="/admin/messages"
                className="flex flex-col items-center p-4 rounded-lg border border-green-100 hover:bg-green-50 transition-colors"
              >
                <MessageSquare className="w-8 h-8 text-primary mb-2" />
                <span className="text-sm font-medium text-foreground">Ver Mensagens</span>
              </a>
              <a
                href="/admin/testimonials"
                className="flex flex-col items-center p-4 rounded-lg border border-green-100 hover:bg-green-50 transition-colors"
              >
                <Star className="w-8 h-8 text-primary mb-2" />
                <span className="text-sm font-medium text-foreground">Depoimentos</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
