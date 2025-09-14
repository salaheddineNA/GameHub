"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import type { Game } from "@/lib/data" // Import the Game type

interface GameDetailDownloadButtonProps {
  game: Game
}

export function GameDetailDownloadButton({ game }: GameDetailDownloadButtonProps) {
  const [isDownloaded, setIsDownloaded] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const username = localStorage.getItem("username")
    setIsLoggedIn(!!username)

    if (username) {
      const downloadedGames = JSON.parse(localStorage.getItem(`downloaded_games_${username}`) || "[]")
      setIsDownloaded(downloadedGames.includes(game.id))
    }

    const handleStorageChange = () => {
      const currentUsername = localStorage.getItem("username")
      setIsLoggedIn(!!currentUsername)
      if (currentUsername) {
        const downloadedGames = JSON.parse(localStorage.getItem(`downloaded_games_${currentUsername}`) || "[]")
        setIsDownloaded(downloadedGames.includes(game.id))
      } else {
        setIsDownloaded(false)
      }
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [game.id])

  const handleDownload = () => {
    const username = localStorage.getItem("username")
    if (username) {
      const downloadedGames = JSON.parse(localStorage.getItem(`downloaded_games_${username}`) || "[]")
      if (!downloadedGames.includes(game.id)) {
        const newDownloadedGames = [...downloadedGames, game.id]
        localStorage.setItem(`downloaded_games_${username}`, JSON.stringify(newDownloadedGames))
        setIsDownloaded(true)
        window.dispatchEvent(new Event("storage")) // Trigger storage event
      }
    }
  }

  return (
    <>
      {isLoggedIn ? (
        <Button
          onClick={handleDownload}
          disabled={isDownloaded}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white text-lg px-8 py-4"
        >
          <Download className="mr-2 h-5 w-5" />
          {isDownloaded ? "Téléchargé" : "Télécharger"}
        </Button>
      ) : (
        <Button disabled className="w-full bg-gray-600 text-gray-400 cursor-not-allowed text-lg px-8 py-4">
          Connectez-vous pour télécharger
        </Button>
      )}
    </>
  )
}
