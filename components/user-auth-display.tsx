"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { User } from "lucide-react"
import { useRouter } from "next/navigation"

export function UserAuthDisplay() {
  const [username, setUsername] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const storedUsername = localStorage.getItem("username")
    setUsername(storedUsername)

    const handleStorageChange = () => {
      setUsername(localStorage.getItem("username"))
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("username")
    localStorage.removeItem("user_email")
    localStorage.removeItem("user_password")
    setUsername(null)
    router.push("/login")
  }

  return (
    <>
      {username ? (
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/profile"
            className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <User className="h-5 w-5 inline-block mr-1" /> {username}
          </Link>
          {/* Utiliser un Link au lieu d'un Button pour la déconnexion pour une meilleure cohérence d'alignement */}
          <Link
            href="#" // Ou une route de déconnexion si vous en avez une spécifique
            onClick={handleLogout}
            className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.7s" }}
          >
            Déconnexion
          </Link>
        </div>
      ) : (
        <Link
          href="/login"
          className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          Se connecter
        </Link>
      )}
    </>
  )
}
