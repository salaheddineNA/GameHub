"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [message, setMessage] = useState<string | null>(null)
  const [isSignUp, setIsSignUp] = useState(false) // State to toggle between sign-in and sign-up
  const router = useRouter()

  const handleAuth = (event: React.FormEvent) => {
    event.preventDefault()
    setMessage(null)

    // Admin credentials for demo
    const ADMIN_EMAIL = "admin@gamehub.com"
    const ADMIN_PASSWORD = "adminpass"
    const ADMIN_USERNAME = "Admin"

    if (isSignUp) {
      // Simulate Sign Up
      if (username && email && password) {
        // Prevent signing up as admin
        if (email === ADMIN_EMAIL) {
          setMessage("Cet email est réservé. Veuillez en utiliser un autre.")
          return
        }

        // Save to the correct localStorage key
        const existingUsers = JSON.parse(localStorage.getItem("gamehub_users_html_js") || "[]")
        if (existingUsers.some((user: any) => user.email === email)) {
          setMessage("Cet email est déjà enregistré.")
          return
        }

        existingUsers.push({ username, email, password })
        localStorage.setItem("gamehub_users_html_js", JSON.stringify(existingUsers))

        localStorage.setItem("username", username)
        localStorage.setItem("user_email", email)
        localStorage.setItem("user_password", password)
        localStorage.removeItem("isAdmin") // Ensure non-admin on signup
        setMessage("Inscription réussie ! Vous pouvez maintenant vous connecter.")
        setIsSignUp(false) // Switch to login view after successful signup
      } else {
        setMessage("Veuillez remplir tous les champs pour l'inscription.")
      }
    } else {
      // Simulate Sign In
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        localStorage.setItem("username", ADMIN_USERNAME)
        localStorage.setItem("user_email", ADMIN_EMAIL)
        localStorage.setItem("user_password", ADMIN_PASSWORD)
        localStorage.setItem("isAdmin", "true") // Set admin flag
        setMessage("Connexion administrateur réussie !")
        router.push("/admin/dashboard") // Redirect to admin dashboard
      } else {
        const existingUsers = JSON.parse(localStorage.getItem("gamehub_users_html_js") || "[]")
        const user = existingUsers.find((u: any) => u.email === email && u.password === password)

        if (user) {
          localStorage.setItem("username", user.username)
          localStorage.setItem("user_email", user.email)
          localStorage.setItem("user_password", user.password)
          localStorage.removeItem("isAdmin") // Ensure non-admin on regular login
          setMessage("Connexion réussie !")
          router.push("/") // Redirect to home page
        } else {
          setMessage("Email ou mot de passe incorrect.")
        }
      }
    }
  }

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-gray-950 p-4">
      <Card className="w-full max-w-md bg-gray-900 border-gray-800 text-gray-50">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl text-purple-400">{isSignUp ? "Inscrivez-vous" : "Connectez-vous"}</CardTitle>
          <CardDescription className="text-gray-400">
            Entrez vos informations ci-dessous pour {isSignUp ? "créer un compte" : "accéder à votre compte"}.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <form onSubmit={handleAuth} className="space-y-4">
            {isSignUp && (
              <div className="grid gap-2">
                <Label htmlFor="username">Nom d'utilisateur</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="gamer_pro"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
                />
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
              />
            </div>
            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              {isSignUp ? "S'inscrire" : "Se connecter"}
            </Button>
            {message && (
              <p className={`text-sm mt-2 ${message.includes("réussie") ? "text-green-500" : "text-red-500"}`}>
                {message}
              </p>
            )}
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-gray-900 px-2 text-gray-400">Ou</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full border-gray-700 text-gray-50 hover:bg-gray-700 hover:text-purple-400 bg-transparent"
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp ? "J'ai déjà un compte" : "Créer un compte"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
