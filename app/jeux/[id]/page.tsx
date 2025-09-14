"use client" // Rendre ce composant client pour utiliser useState et useEffect

import { useState, useEffect } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import { getGamesFromLocalStorage } from "@/lib/data" // Import getGamesFromLocalStorage
import { GameDetailDownloadButton } from "@/components/game-detail-download-button" // Import the client component
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog" // Import Dialog components
import { Button } from "@/components/ui/button" // Import Button for navigation
import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react" // Import icons

interface GameDetailPageProps {
  params: {
    id: string
  }
}

export default function GameDetailPage({ params }: GameDetailPageProps) {
  const gameId = Number.parseInt(params.id)
  const [game, setGame] = useState(() => getGamesFromLocalStorage().find((g) => g.id === gameId))

  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const handleStorageChange = () => {
      setGame(getGamesFromLocalStorage().find((g) => g.id === gameId))
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [gameId]) // Re-find game if ID changes (though it shouldn't for a specific page)

  if (!game) {
    notFound() // Affiche la page 404 de Next.js si le jeu n'est pas trouvé
  }

  const openLightbox = (index: number) => {
    console.log("Opening lightbox with image index:", index) // Debugging log
    setCurrentImageIndex(index)
    setIsLightboxOpen(true)
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
  }

  const goToNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % game.screenshots.length)
  }

  const goToPreviousImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + game.screenshots.length) % game.screenshots.length)
  }

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isLightboxOpen) return

      if (event.key === "ArrowRight") {
        goToNextImage()
      } else if (event.key === "ArrowLeft") {
        goToPreviousImage()
      } else if (event.key === "Escape") {
        closeLightbox()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isLightboxOpen, game.screenshots.length]) // Depend on isLightboxOpen and screenshots length

  return (
    <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 bg-gray-950 text-gray-50">
      <div className="mb-8">
        <Link href="/jeux" className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors">
          <ArrowLeft className="mr-2 h-5 w-5" />
          Retour à tous les jeux
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative w-full h-[300px] md:h-[450px] lg:h-[550px] rounded-lg overflow-hidden shadow-lg animate-fade-in-up">
          <Image src={game.image || "/placeholder.svg"} alt={game.title} layout="fill" objectFit="cover" quality={90} />
        </div>
        <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h1 className="text-5xl font-bold text-purple-400">{game.title}</h1>
          <p className="text-gray-300 text-xl">{game.description}</p>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="font-semibold">Catégorie:</span>
            <span className="bg-gray-800 text-purple-300 px-3 py-1 rounded-full text-sm">{game.category}</span>
          </div>
          <GameDetailDownloadButton game={game} /> {/* Client component for download */}
          {/* Section "À propos du jeu" */}
          <Card className="bg-gray-900 border-gray-800 text-gray-50 mt-8">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-400">À propos de {game.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                {/* Placeholder for more detailed description */}
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                deserunt mollit anim id est laborum.
              </p>
              <ul className="mt-4 space-y-2 text-gray-300">
                <li>
                  <span className="font-semibold">Développeur:</span> Studio XYZ
                </li>
                <li>
                  <span className="font-semibold">Date de sortie:</span> 2023-10-26
                </li>
                <li>
                  <span className="font-semibold">Plateforme:</span> PC
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Nouvelle section pour les captures d'écran */}
      {game.screenshots && game.screenshots.length > 0 && (
        <div className="mt-16 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Card className="bg-gray-900 border-gray-800 text-gray-50">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-400">Captures d'écran</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {game.screenshots.map((screenshot, index) => (
                  <div
                    key={index}
                    className="relative w-full h-[200px] rounded-lg overflow-hidden shadow-md cursor-pointer transition-transform hover:scale-105"
                    onClick={() => openLightbox(index)}
                  >
                    <Image
                      src={screenshot || "/placeholder.svg"}
                      alt={`${game.title} Screenshot ${index + 1}`}
                      layout="fill"
                      objectFit="cover"
                      quality={80}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Lightbox Dialog */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogOverlay className="bg-black/80" />
        {/* Modified DialogContent styling for better visibility and centering */}
        <DialogContent className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vh] max-w-screen-lg max-h-screen-lg p-0 bg-transparent border-none flex items-center justify-center z-50">
          <div className="relative w-full h-full">
            <Image
              src={game.screenshots[currentImageIndex] || "/placeholder.svg"}
              alt={`${game.title} Screenshot ${currentImageIndex + 1}`}
              layout="fill"
              objectFit="contain"
              className="rounded-lg shadow-xl"
            />
          </div>

          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
            aria-label="Fermer la lightbox"
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Previous Button */}
          {game.screenshots.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPreviousImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 z-10"
              aria-label="Image précédente"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
          )}

          {/* Next Button */}
          {game.screenshots.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 z-10"
              aria-label="Image suivante"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
