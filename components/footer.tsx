import Link from "next/link"
import { Gamepad2, Facebook, Twitter, Instagram, Linkedin } from "lucide-react" // Import social media icons

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 md:py-16 border-t border-gray-800 animate-fade-in-up">
      <div className="container px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {/* Column 1: Brand and Description */}
        <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="h-8 w-8 text-purple-400" />
            <span className="font-bold text-2xl text-purple-400">GameHub</span>
          </Link>
          <p className="text-sm max-w-md">
            Votre destination ultime pour les jeux PC. Plongez dans un monde de divertissement sans fin.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-50">Navigation</h3>
          <nav className="space-y-2 flex flex-col">
            <Link href="/" className="text-sm hover:underline hover:text-purple-400">
              Accueil
            </Link>
            <Link href="/jeux" className="text-sm hover:underline hover:text-purple-400">
              Jeux
            </Link>
            <Link href="/categories" className="text-sm hover:underline hover:text-purple-400">
              Catégories
            </Link>
            <Link href="/profile" className="text-sm hover:underline hover:text-purple-400">
              Mon Profil
            </Link>
          </nav>
        </div>

        {/* Column 3: Support Links */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-50">Support</h3>
          <nav className="space-y-2 flex flex-col">
            <Link href="/contact" className="text-sm hover:underline hover:text-purple-400">
              Contact
            </Link>
            <Link href="#" className="text-sm hover:underline hover:text-purple-400">
              FAQ
            </Link>
            <Link href="#" className="text-sm hover:underline hover:text-purple-400">
              Aide
            </Link>
          </nav>
        </div>

        {/* Column 4: Legal Links (on larger screens, this might be col 5) */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-50">Légal</h3>
          <nav className="space-y-2 flex flex-col">
            <Link href="#" className="text-sm hover:underline hover:text-purple-400">
              Conditions d'utilisation
            </Link>
            <Link href="#" className="text-sm hover:underline hover:text-purple-400">
              Politique de confidentialité
            </Link>
          </nav>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="container px-4 md:px-6 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} GameHub. Tous droits réservés.</p>
      </div>
    </footer>
  )
}
