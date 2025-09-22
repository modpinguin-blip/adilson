import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { createClient } from "@/lib/supabase/server"
import "./globals.css"
import { Suspense } from "react"

async function getSiteSettings() {
  const supabase = await createClient()
  const { data } = await supabase
    .from("site_settings")
    .select("setting_key, setting_value")
    .in("setting_key", ["site_title", "site_description", "site_favicon_url"])

  const settings = data?.reduce(
    (acc, item) => ({
      ...acc,
      [item.setting_key]: item.setting_value,
    }),
    {
      site_title: "Terapias & Reiki",
      site_description: "Encontre seu equilíbrio interior através de terapias naturais e Reiki",
      site_favicon_url: "",
    },
  ) || {
    site_title: "Terapias & Reiki",
    site_description: "Encontre seu equilíbrio interior através de terapias naturais e Reiki",
    site_favicon_url: "",
  }

  return settings
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  return {
    title: settings.site_title,
    description: settings.site_description,
    generator: "v0.app",
    ...(settings.site_favicon_url && {
      icons: {
        icon: settings.site_favicon_url,
      },
    }),
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
