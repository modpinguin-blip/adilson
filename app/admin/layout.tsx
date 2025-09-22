import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminSidebar } from "@/components/admin-sidebar"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  if (data.user.email !== "cpinguin@live.com") {
    await supabase.auth.signOut()
    redirect("/auth/login?error=unauthorized")
  }

  const adminUser = {
    email: data.user.email,
    is_active: true,
    is_super_admin: true,
  }

  return (
    <div className="min-h-screen bg-green-50/30">
      <AdminSidebar user={data.user} adminUser={adminUser} />
      <div className="lg:pl-64">
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
