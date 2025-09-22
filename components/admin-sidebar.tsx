"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Heart,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  Menu,
  X,
  ImageIcon,
  BookOpen,
  User,
  Palette,
  Users,
  Stethoscope,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Páginas",
    href: "/admin/pages",
    icon: FileText,
  },
  {
    name: "Terapias",
    href: "/admin/therapies",
    icon: Heart,
  },
  {
    name: "Detalhes Terapias",
    href: "/admin/therapy-details",
    icon: Stethoscope,
  },
  {
    name: "Banners",
    href: "/admin/banners",
    icon: ImageIcon,
  },
  {
    name: "Vivência Terapêutica",
    href: "/admin/blog",
    icon: BookOpen,
  },
  {
    name: "Editor Sobre",
    href: "/admin/about-editor",
    icon: User,
  },
  {
    name: "Mensagens",
    href: "/admin/messages",
    icon: MessageSquare,
  },
  {
    name: "Depoimentos",
    href: "/admin/testimonials",
    icon: Star,
  },
  {
    name: "Configurações Site",
    href: "/admin/site-settings",
    icon: Palette,
  },
  {
    name: "Configurações",
    href: "/admin/settings",
    icon: Settings,
  },
]

const superAdminNavigation = [
  {
    name: "Gerenciar Usuários",
    href: "/admin/user-management",
    icon: Users,
  },
]

interface AdminSidebarProps {
  user: any
  adminUser?: {
    is_super_admin: boolean
    is_active: boolean
  }
}

export function AdminSidebar({ user, adminUser }: AdminSidebarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const allNavigation = adminUser?.is_super_admin ? [...navigation, ...superAdminNavigation] : navigation

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-white shadow-md"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-green-100 transform transition-transform duration-200 ease-in-out lg:translate-x-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-green-100">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-primary">Admin</span>
            </Link>
          </div>

          {/* User Info */}
          <div className="p-6 border-b border-green-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">
                  {user?.user_metadata?.full_name?.charAt(0) || user?.email?.charAt(0) || "A"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user?.user_metadata?.full_name || "Admin"}
                  {adminUser?.is_super_admin && (
                    <span className="ml-2 text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">Super</span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {allNavigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-green-50",
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-green-100">
            <Button
              variant="ghost"
              onClick={handleSignOut}
              className="w-full justify-start text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Sair
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
