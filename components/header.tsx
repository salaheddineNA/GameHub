import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Gamepad2 } from "lucide-react"
import { UserAuthDisplay } from "@/components/user-auth-display"

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center border-b border-gray-800">
      <Link
        href="/" // Changed to root for consistency
        className="flex items-center justify-center gap-2 animate-fade-in-up"
        style={{ animationDelay: "0.1s" }}
      >
        <Gamepad2 className="h-6 w-6 text-purple-400" />
        <span className="font-bold text-lg text-purple-400">GameHub</span>
      </Link>

      <div className="ml-auto flex items-center gap-4 sm:gap-6">
        <nav className="flex gap-4 sm:gap-6">
          <Link
            href="/" // Changed to root for consistency
            className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Accueil
          </Link>
          <Link
            href="/jeux" // Lien vers la nouvelle page "Jeux"
            className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Jeux
          </Link>
          <Link
            href="/categories" // Lien vers la nouvelle page "Catégories"
            className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Catégories
          </Link>
          <Link
            href="/contact" // Lien vers la nouvelle page "Contact"
            className="text-sm font-medium hover:text-purple-400 transition-colors animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            Contact
          </Link>
          <UserAuthDisplay />
        </nav>
        <div className="flex items-center gap-2 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <Input
            type="search"
            placeholder="Rechercher un jeu..."
            className="w-full max-w-xs bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
          />
          <Button variant="ghost" size="icon" className="hover:bg-gray-800 text-gray-400 hover:text-purple-400">
            <Search className="h-5 w-5" />
            <span className="sr-only">Rechercher</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
