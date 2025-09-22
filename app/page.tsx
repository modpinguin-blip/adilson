import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Heart, Sparkles, Star, ArrowRight } from "lucide-react"
import { Banner } from "@/components/banner"

export default async function HomePage() {
  const supabase = await createClient()

  // Buscar banners ativos
  const { data: banners } = await supabase
    .from("banners")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true })

  // Buscar terapias ativas
  const { data: therapies } = await supabase.from("therapies").select("*").eq("is_active", true).limit(4)

  // Buscar depoimentos publicados
  const { data: testimonials } = await supabase.from("testimonials").select("*").eq("is_published", true).limit(3)

  // Separar banners por posição
  const heroBanners = banners?.filter((banner) => banner.position === "hero") || []
  const middleBanners = banners?.filter((banner) => banner.position === "middle") || []
  const bottomBanners = banners?.filter((banner) => banner.position === "bottom") || []

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {heroBanners.map((banner) => (
        <Banner
          key={banner.id}
          title={banner.title}
          subtitle={banner.subtitle}
          imageUrl={banner.image_url}
          buttonText={banner.button_text}
          buttonLink={banner.button_link}
          position={banner.position}
        />
      ))}

      {/* Hero Section - só mostra se não houver banner hero */}
      {heroBanners.length === 0 && (
        <section className="relative bg-gradient-to-br from-green-50 to-green-100 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Encontre seu Equilíbrio Interior
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
                Descubra o poder transformador das terapias naturais e do Reiki. Uma jornada de autoconhecimento e cura
                que conecta corpo, mente e espírito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="/contato">
                    Agendar Consulta
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/terapias">Conhecer Terapias</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Terapias Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Terapias Oferecidas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Cada terapia é cuidadosamente adaptada às suas necessidades individuais, promovendo cura e bem-estar de
              forma natural.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {therapies?.map((therapy) => (
              <Card key={therapy.id} className="border-green-100 hover:shadow-lg transition-shadow">
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{therapy.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed mb-4">{therapy.description}</CardDescription>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Duração: {therapy.duration_minutes} min</p>
                    <p className="font-semibold text-primary">R$ {therapy.price?.toFixed(2)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/terapias">
                Ver Todas as Terapias
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {middleBanners.map((banner) => (
        <Banner
          key={banner.id}
          title={banner.title}
          subtitle={banner.subtitle}
          imageUrl={banner.image_url}
          buttonText={banner.button_text}
          buttonLink={banner.button_link}
          position={banner.position}
        />
      ))}

      {/* Depoimentos Section */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-20 bg-green-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">O que Nossos Clientes Dizem</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Experiências reais de pessoas que encontraram equilíbrio e bem-estar através de nossas terapias.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="border-green-100">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.content}"</p>
                    <div className="border-t border-green-100 pt-4">
                      <p className="font-semibold text-foreground">{testimonial.client_name}</p>
                      {testimonial.therapy_type && (
                        <p className="text-sm text-muted-foreground">{testimonial.therapy_type}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {bottomBanners.map((banner) => (
        <Banner
          key={banner.id}
          title={banner.title}
          subtitle={banner.subtitle}
          imageUrl={banner.image_url}
          buttonText={banner.button_text}
          buttonLink={banner.button_link}
          position={banner.position}
        />
      ))}

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Pronto para Iniciar sua Jornada de Bem-estar?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Entre em contato hoje mesmo e descubra como nossas terapias podem transformar sua vida, trazendo mais
              equilíbrio, paz e vitalidade.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/contato">
                Agendar Primeira Consulta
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
