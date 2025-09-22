import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Heart, Clock, DollarSign, ArrowRight, Info } from "lucide-react"

export default async function TerapiasPage() {
  const supabase = await createClient()

  // Buscar todas as terapias ativas
  const { data: therapies } = await supabase.from("therapies").select("*").eq("is_active", true).order("title")

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Nossas Terapias</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Descubra uma variedade de terapias naturais cuidadosamente selecionadas para promover seu bem-estar
              físico, mental e espiritual.
            </p>
          </div>
        </div>
      </section>

      {/* Terapias Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {therapies?.map((therapy) => (
              <Card key={therapy.id} className="border-green-100 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Heart className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{therapy.title}</CardTitle>
                        <CardDescription className="text-base mt-1">{therapy.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{therapy.detailed_description}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-green-100">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{therapy.duration_minutes} min</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm font-semibold text-primary">
                        <DollarSign className="w-4 h-4" />
                        <span>R$ {therapy.price?.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {therapy.slug && (
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/terapias/${therapy.slug}`}>
                            <Info className="w-3 h-3 mr-1" />
                            Saiba Mais
                          </Link>
                        </Button>
                      )}
                      <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                        <Link href="/contato">
                          Agendar
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {(!therapies || therapies.length === 0) && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">Nenhuma terapia disponível no momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Interessado em Alguma Terapia?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Entre em contato para agendar uma consulta ou esclarecer suas dúvidas. Estou aqui para ajudá-lo a
              encontrar a terapia ideal para suas necessidades.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/contato">
                Entrar em Contato
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
