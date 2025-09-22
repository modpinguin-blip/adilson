"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertTriangle, CheckCircle } from "lucide-react"

export default function SetupAdminPage() {
  const [email, setEmail] = useState("cpinguin@live.com")
  const [password, setPassword] = useState("58915587Ab@")
  const [message, setMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setMessage(null)
    setIsSuccess(false)

    try {
      const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (loginData.user) {
        setMessage("Usuário já existe! Você pode fazer login normalmente.")
        setIsSuccess(true)
        return
      }

      // Se não conseguiu fazer login, tentar criar o usuário
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/admin`,
        },
      })

      if (error) throw error

      setMessage("Usuário administrador criado com sucesso! Verifique seu email para confirmar a conta.")
      setIsSuccess(true)
    } catch (error: unknown) {
      setMessage(error instanceof Error ? error.message : "Ocorreu um erro ao criar o usuário")
      setIsSuccess(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="w-full max-w-md">
        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-bold text-primary">Setup Administrador</CardTitle>
            <CardDescription className="text-muted-foreground">Criar conta de administrador principal</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-green-200 focus:border-primary"
                  readOnly
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-green-200 focus:border-primary"
                />
              </div>
              {message && (
                <div
                  className={`text-sm p-3 rounded-md flex items-start space-x-2 ${
                    isSuccess ? "text-green-700 bg-green-50" : "text-destructive bg-red-50"
                  }`}
                >
                  {isSuccess ? (
                    <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  )}
                  <span>{message}</span>
                </div>
              )}
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                {isLoading ? "Criando..." : "Criar Administrador"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
