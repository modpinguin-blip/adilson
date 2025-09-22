import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Heart, Award, Users, Clock, ArrowRight } from "lucide-react"

export default async function SobrePage() {
  const supabase = await createClient()

  const { data: aboutData } = await supabase.from("about_page_data").select("*").single()

  const { data: page } = await supabase.from("pages").select("*").eq("slug", "sobre").eq("is_published", true).single()

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              {page?.title || "Sobre Mim"}
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Conheça minha jornada e abordagem terapêutica dedicada ao seu bem-estar.
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Foto e Informações Básicas */}
              <div className="lg:col-span-1">
                <Card className="border-green-100">
                  <CardContent className="p-6 text-center">
                    {aboutData?.therapist_photo ? (
                      <img
                        src={aboutData.therapist_photo || "/placeholder.svg"}
                        alt={aboutData.therapist_name}
                        className="w-32 h-32 rounded-full object-cover mx-auto mb-6"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Heart className="w-16 h-16 text-primary" />
                      </div>
                    )}
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {aboutData?.therapist_name || "Terapeuta Holística"}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {aboutData?.therapist_title || "Especialista em Reiki e Terapias Naturais"}
                    </p>
                    <Button asChild className="w-full bg-primary hover:bg-primary/90">
                      <Link href="/contato">Agendar Consulta</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Conteúdo da Página */}
              <div className="lg:col-span-2 space-y-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {aboutData?.bio_content ||
                      page?.content ||
                      `Sou uma terapeuta dedicada ao bem-estar e crescimento pessoal, 
                    com mais de 10 anos de experiência em terapias alternativas. Minha jornada começou 
                    com a busca pelo meu próprio equilíbrio e hoje tenho o privilégio de ajudar outras 
                    pessoas a encontrarem o seu caminho para a harmonia interior.`}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{aboutData?.years_experience || 10}+</div>
                    <div className="text-sm text-muted-foreground">Anos de Experiência</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{aboutData?.clients_served || 500}+</div>
                    <div className="text-sm text-muted-foreground">Clientes Atendidos</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{aboutData?.specialties_count || 4}</div>
                    <div className="text-sm text-muted-foreground">Especialidades</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{aboutData?.satisfaction_rate || 98}%</div>
                    <div className="text-sm text-muted-foreground">Satisfação</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-foreground">Minha Abordagem Terapêutica</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-green-100">
                      <CardContent className="p-6">
                        <h4 className="font-semibold text-foreground mb-3">
                          {aboutData?.approach_title_1 || "Cuidado Personalizado"}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {aboutData?.approach_content_1 ||
                            "Cada sessão é adaptada às suas necessidades específicas, respeitando seu ritmo e processo individual de cura."}
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-green-100">
                      <CardContent className="p-6">
                        <h4 className="font-semibold text-foreground mb-3">
                          {aboutData?.approach_title_2 || "Visão Holística"}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {aboutData?.approach_content_2 ||
                            "Trabalho considerando o ser humano em sua totalidade: corpo, mente, emoções e espírito em harmonia."}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">Vamos Conversar?</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Estou aqui para ajudá-lo em sua jornada de autoconhecimento e bem-estar. Entre em contato para agendar uma
              consulta ou esclarecer suas dúvidas.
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
