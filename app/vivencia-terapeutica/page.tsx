import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Calendar, ExternalLink, ArrowRight } from "lucide-react"

export default async function VivenciaTerapeuticaPage() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Vivência Terapêutica</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Compartilho experiências, conhecimentos e reflexões sobre o caminho da cura e do autoconhecimento.
            </p>
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Card key={post.id} className="border-green-100 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    {post.featured_image && (
                      <div className="aspect-video overflow-hidden rounded-t-lg">
                        <img
                          src={post.featured_image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center text-sm text-muted-foreground mb-3">
                        <Calendar className="w-4 h-4 mr-2" />
                        {new Date(post.published_at).toLocaleDateString("pt-BR")}
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2">{post.title}</h3>
                      {post.excerpt && <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>}
                      <div className="flex items-center justify-between">
                        <Link
                          href={`/vivencia-terapeutica/${post.slug}`}
                          className="text-primary hover:text-primary/80 font-medium text-sm"
                        >
                          Ler mais
                          <ArrowRight className="w-4 h-4 ml-1 inline" />
                        </Link>
                        {post.external_link && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={post.external_link} target="_blank" rel="noopener noreferrer">
                              Saiba mais
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-6">
                Ainda não há posts publicados. Volte em breve para conferir novos conteúdos!
              </p>
              <Button asChild>
                <Link href="/contato">Entre em Contato</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
