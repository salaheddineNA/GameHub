"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Download } from "lucide-react"
import Link from "next/link" // Import Link

interface Game {
  id: number
  title: string
  description: string
  image: string
  category: string
}

interface GameCardWithDownloadProps {
  game: Game
}

export function GameCardWithDownload({ game }: GameCardWithDownloadProps) {
  const [isDownloaded, setIsDownloaded] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const username = localStorage.getItem("username")
    setIsLoggedIn(!!username) // Check if user is logged in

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

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent the Link from triggering
    const username = localStorage.getItem("username")
    if (username) {
      const downloadedGames = JSON.parse(localStorage.getItem(`downloaded_games_${username}`) || "[]")
      if (!downloadedGames.includes(game.id)) {
        const newDownloadedGames = [...downloadedGames, game.id]
        localStorage.setItem(`downloaded_games_${username}`, JSON.stringify(newDownloadedGames))
        setIsDownloaded(true)
        // Trigger storage event for other tabs/windows
        window.dispatchEvent(new Event("storage"))
      }
    }
  }

  return (
    <Link href={`/jeux/${game.id}`} className="block">
      <Card className="flex flex-col h-full bg-gray-800 border-gray-700 text-gray-50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20">
        <CardHeader>
          <Image
            src={game.image || "/placeholder.svg"}
            width={400}
            height={300}
            alt={game.title}
            className="aspect-video object-cover rounded-md"
          />
        </CardHeader>
        <CardContent className="flex-1">
          <CardTitle className="text-purple-300">{game.title}</CardTitle>
          <CardDescription className="mt-2 text-gray-400">{game.description}</CardDescription>
        </CardContent>
        <CardFooter>
          {isLoggedIn ? (
            <Button
              onClick={handleDownload}
              disabled={isDownloaded}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Download className="mr-2 h-4 w-4" />
              {isDownloaded ? "Téléchargé" : "Télécharger"}
            </Button>
          ) : (
            <Button disabled className="w-full bg-gray-600 text-gray-400 cursor-not-allowed">
              Connectez-vous pour télécharger
            </Button>
          )}
        </CardFooter>
      </Card>
    </Link>
  )
}
