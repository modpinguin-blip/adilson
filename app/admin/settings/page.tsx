import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings, ExternalLink } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
        <p className="text-muted-foreground">Gerencie as configurações do seu site</p>
      </div>

      {/* Settings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-green-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Site Público</span>
            </CardTitle>
            <CardDescription>Acesse e visualize seu site público</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <a href="/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Ver Site Público
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-green-100">
          <CardHeader>
            <CardTitle>Informações do Sistema</CardTitle>
            <CardDescription>Detalhes sobre a plataforma</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Versão:</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Plataforma:</span>
              <span className="font-medium">Next.js + Supabase</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-medium text-green-600">Online</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Help Section */}
      <Card className="border-green-100 bg-green-50">
        <CardHeader>
          <CardTitle>Precisa de Ajuda?</CardTitle>
          <CardDescription>Recursos e suporte para usar seu painel administrativo</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Como usar o painel:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Use "Terapias" para gerenciar seus serviços</li>
                <li>• Em "Páginas" você pode editar conteúdo do site</li>
                <li>• "Mensagens" mostra contatos dos visitantes</li>
                <li>• "Depoimentos" permite gerenciar avaliações</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Dicas importantes:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mantenha suas terapias sempre atualizadas</li>
                <li>• Responda às mensagens rapidamente</li>
                <li>• Publique depoimentos para gerar confiança</li>
                <li>• Revise o conteúdo das páginas regularmente</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
