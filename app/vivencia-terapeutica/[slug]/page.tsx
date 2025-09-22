import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, ExternalLink, ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const supabase = await createClient()

  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", params.slug)
    .eq("is_published", true)
    .single()

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <article className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-8">
              <Link
                href="/vivencia-terapeutica"
                className="inline-flex items-center text-primary hover:text-primary/80 text-sm"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar para Vivência Terapêutica
              </Link>
            </div>

            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center text-sm text-muted-foreground mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(post.published_at).toLocaleDateString("pt-BR")}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">{post.title}</h1>
              {post.excerpt && (
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">{post.excerpt}</p>
              )}
            </header>

            {/* Featured Image */}
            {post.featured_image && (
              <div className="mb-8">
                <img
                  src={post.featured_image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg"
                />
              </div>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-8">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            {/* External Link */}
            {post.external_link && (
              <div className="border-t border-green-100 pt-8">
                <div className="bg-green-50 rounded-lg p-6 text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Quer saber mais sobre este tema?</h3>
                  <Button asChild size="lg">
                    <a href={post.external_link} target="_blank" rel="noopener noreferrer">
                      Saiba mais
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="border-t border-green-100 pt-8 mt-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">Gostou do conteúdo?</h3>
                <p className="text-muted-foreground mb-6">
                  Entre em contato para agendar uma consulta ou esclarecer suas dúvidas.
                </p>
                <Button asChild size="lg">
                  <Link href="/contato">Entrar em Contato</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
