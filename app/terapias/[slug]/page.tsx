import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Clock, DollarSign, ExternalLink, Play } from "lucide-react"
import { notFound } from "next/navigation"

interface TherapyDetailPageProps {
  params: {
    slug: string
  }
}

export default async function TherapyDetailPage({ params }: TherapyDetailPageProps) {
  const supabase = await createClient()

  // Buscar terapia pelo slug
  const { data: therapy } = await supabase
    .from("therapies")
    .select(`
      *,
      therapy_details (
        detailed_content,
        youtube_video_url,
        external_link_url,
        external_link_text
      )
    `)
    .eq("slug", params.slug)
    .eq("is_active", true)
    .single()

  if (!therapy) {
    notFound()
  }

  const details = therapy.therapy_details?.[0]

  // Extrair ID do vídeo do YouTube
  const getYouTubeVideoId = (url: string) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
    const match = url.match(regex)
    return match ? match[1] : null
  }

  const videoId = details?.youtube_video_url ? getYouTubeVideoId(details.youtube_video_url) : null

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/terapias"
              className="inline-flex items-center text-primary hover:text-primary/80 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para Terapias
            </Link>

            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">{therapy.title}</h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
                {therapy.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Therapy Info Card */}
            <Card className="border-green-100">
              <CardHeader>
                <CardTitle className="text-2xl">Sobre esta Terapia</CardTitle>
                <CardDescription>{therapy.detailed_description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Detailed Content */}
                {details?.detailed_content && (
                  <div
                    className="prose prose-green max-w-none"
                    dangerouslySetInnerHTML={{ __html: details.detailed_content }}
                  />
                )}

                {/* Video Section */}
                {videoId && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold flex items-center">
                      <Play className="w-5 h-5 mr-2 text-primary" />
                      Vídeo Explicativo
                    </h3>
                    <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title={`Vídeo sobre ${therapy.title}`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                {/* Therapy Details */}
                <div className="flex items-center justify-between pt-6 border-t border-green-100">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span className="font-medium">{therapy.duration_minutes} minutos</span>
                    </div>
                    <div className="flex items-center space-x-2 text-primary font-semibold">
                      <DollarSign className="w-5 h-5" />
                      <span className="text-lg">R$ {therapy.price?.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/contato">
                  Agendar Consulta
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              {details?.external_link_url && (
                <Button asChild variant="outline" size="lg">
                  <Link href={details.external_link_url} target="_blank" rel="noopener noreferrer">
                    {details.external_link_text || "Saiba Mais"}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
