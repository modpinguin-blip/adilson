import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface BannerProps {
  title: string
  subtitle?: string
  imageUrl: string
  buttonText?: string
  buttonLink?: string
  position: "hero" | "middle" | "bottom"
}

export function Banner({ title, subtitle, imageUrl, buttonText, buttonLink, position }: BannerProps) {
  const isHero = position === "hero"

  return (
    <section className={`relative ${isHero ? "h-[70vh] min-h-[500px]" : "h-[50vh] min-h-[300px]"} overflow-hidden`}>
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${imageUrl})` }}>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="container mx-auto px-4 text-center text-white">
          <div className={`max-w-4xl mx-auto ${isHero ? "space-y-6" : "space-y-4"}`}>
            <h1 className={`font-bold text-balance ${isHero ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"}`}>
              {title}
            </h1>
            {subtitle && (
              <p className={`text-white/90 text-pretty leading-relaxed ${isHero ? "text-xl" : "text-lg"}`}>
                {subtitle}
              </p>
            )}
            {buttonText && buttonLink && (
              <div className="pt-4">
                <Button asChild size={isHero ? "lg" : "default"} className="bg-primary hover:bg-primary/90">
                  <Link href={buttonLink}>
                    {buttonText}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
