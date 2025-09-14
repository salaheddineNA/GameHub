"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { UserCircle, Gamepad2, Info } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getGamesFromLocalStorage, type Game } from "@/lib/data" // Import getGamesFromLocalStorage and Game type

export default function ProfilePage() {
  const [username, setUsername] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [downloadedGames, setDownloadedGames] = useState<Game[]>([])
  const router = useRouter()

  const loadDownloadedGames = (currentUsername: string) => {
    const allCurrentGames = getGamesFromLocalStorage() // Get the latest games
    const downloadedGameIds = JSON.parse(localStorage.getItem(`downloaded_games_${currentUsername}`) || "[]")
    const gamesData = allCurrentGames.filter((game) => downloadedGameIds.includes(game.id))
    setDownloadedGames(gamesData)
  }

  useEffect(() => {
    const storedUsername = localStorage.getItem("username")
    const storedEmail = localStorage.getItem("user_email")

    if (!storedUsername) {
      router.push("/login") // Redirect if not "logged in"
    } else {
      setUsername(storedUsername)
      setEmail(storedEmail)
      loadDownloadedGames(storedUsername)
    }

    // Listen for storage changes to update downloaded games in real-time
    const handleStorageChange = () => {
      const currentUsername = localStorage.getItem("username")
      if (currentUsername) {
        loadDownloadedGames(currentUsername)
      } else {
        setDownloadedGames([]) // Clear if logged out
      }
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [router]) // Add router to dependency array

  const handleLogout = () => {
    localStorage.removeItem("username")
    localStorage.removeItem("user_email")
    localStorage.removeItem("user_password")
    localStorage.removeItem("isAdmin") // Clear admin flag on logout
    // Clear downloaded games for this user from localStorage
    const currentUsername = username || localStorage.getItem("username")
    if (currentUsername) {
      localStorage.removeItem(`downloaded_games_${currentUsername}`)
    }
    router.push("/login")
  }

  if (!username) {
    return null // Or a loading spinner
  }

  return (
    <div className="flex flex-col md:flex-row md:items-start md:gap-8 max-w-6xl mx-auto min-h-[calc(100dvh-14rem)] py-12 px-4 md:px-6 bg-gray-950 text-gray-50">
      {/* Profile Header Section (Colonne de gauche) */}
      <div className="w-full md:w-1/3 lg:w-1/4 xl:w-1/5 bg-gray-900 border border-gray-800 rounded-lg shadow-lg p-8 mb-8 md:mb-0 relative overflow-hidden animate-fade-in-up md:sticky md:top-8">
        {/* Background element for visual flair */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-gray-900/20 opacity-50 z-0" />
        <div className="relative z-10">
          <div className="flex flex-col items-center space-y-4">
            {/* Avatar Placeholder - MODIFIÉ: w-20 h-20 pour le conteneur, w-12 h-12 pour l'icône, text-4xl pour la taille du texte */}
            <div className="relative w-20 h-20 rounded-full bg-purple-600 flex items-center justify-center text-white text-4xl font-bold border-4 border-purple-400 shadow-xl">
              <UserCircle className="w-12 h-12" />
            </div>
            {/* Titre "Bienvenue" - MODIFIÉ: text-4xl (reverté à l'original) */}
            <h1 className="text-2xl font-bold text-purple-400 animate-fade-in-up text-center">
              Bienvenue, {username}!
            </h1>
            <Button
              onClick={handleLogout}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Se déconnecter
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Content with Tabs (Colonne de droite) */}
      <div className="flex-1 w-full animate-fade-in-up md:mt-0 mt-8">
        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800 border border-gray-700 text-gray-300">
            <TabsTrigger
              value="info"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-sm hover:text-purple-400"
            >
              <Info className="mr-2 h-4 w-4" /> Mes Informations
            </TabsTrigger>
            <TabsTrigger
              value="games"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-sm hover:text-purple-400"
            >
              <Gamepad2 className="mr-2 h-4 w-4" /> Mes Jeux
            </TabsTrigger>
          </TabsList>

          {/* Tab Content for "Mes Informations" */}
          <TabsContent value="info" className="mt-6">
            <Card className="bg-gray-900 border-gray-800 text-gray-50">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-400">Détails du Compte</CardTitle>
                <CardDescription className="text-gray-400">Informations de base de votre profil.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-300 font-medium">Nom d'utilisateur:</p>
                    <p className="text-purple-300 text-lg font-semibold">{username}</p>
                  </div>
                  {email && (
                    <div>
                      <p className="text-gray-300 font-medium">Email:</p>
                      <p className="text-purple-300 text-lg font-semibold">{email}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Content for "Mes Jeux" */}
          <TabsContent value="games" className="mt-6">
            <Card className="bg-gray-900 border-gray-800 text-gray-50">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-400">Mes Jeux Téléchargés</CardTitle>
                <CardDescription className="text-gray-400">Voici les jeux que vous avez "téléchargés".</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 py-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {downloadedGames.length > 0 ? (
                  downloadedGames.map((game, index) => (
                    <Card
                      key={game.id}
                      className="bg-gray-800 border-gray-700 text-gray-50 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/20"
                    >
                      <CardHeader>
                        <Image
                          src={game.image || "/placeholder.svg"}
                          width={300}
                          height={200}
                          alt={game.title}
                          className="aspect-video object-cover rounded-md"
                        />
                      </CardHeader>
                      <CardContent>
                        <CardTitle className="text-purple-300 text-lg">{game.title}</CardTitle>
                        <CardDescription className="mt-1 text-gray-400 text-sm">
                          {game.description.substring(0, 70)}...
                        </CardDescription>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full text-center py-8">
                    <Gamepad2 className="mx-auto h-16 w-16 text-gray-600 mb-4" />
                    <p className="text-gray-400 text-lg mb-4">
                      Vous n'avez pas encore "téléchargé" de jeux. Explorez notre collection !
                    </p>
                    <Link
                      href="/"
                      className="inline-flex h-10 items-center justify-center rounded-md bg-purple-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-purple-700"
                    >
                      Retour à l'accueil
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
