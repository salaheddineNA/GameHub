"use client" // Make this a client component

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { GameCardWithDownload } from "@/components/game-card-with-download"
import { getGamesFromLocalStorage, getCategoriesFromLocalStorage } from "@/lib/data" // Import getCategoriesFromLocalStorage

export default function Component() {
  const [games, setGames] = useState(getGamesFromLocalStorage())
  const [categories, setCategories] = useState(getCategoriesFromLocalStorage())

  useEffect(() => {
    const handleStorageChange = () => {
      setGames(getGamesFromLocalStorage())
      setCategories(getCategoriesFromLocalStorage())
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <>
      <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gray-900 overflow-hidden">
        <Image
          src="https://r4.wallpaperflare.com/wallpaper/364/854/488/digital-art-photoshop-concept-art-futuristic-wallpaper-a444d21f487cf81ee9ce690a63e234d3.jpg"
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          quality={90}
          className="absolute inset-0 z-0 opacity-30"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-gray-950 to-transparent" />
        <div className="container relative z-20 px-4 md:px-6 text-center text-white">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-purple-400 animate-fade-in-up">
              Votre Portail Ultime pour les Jeux PC
            </h1>
            <p
              className="mx-auto max-w-[800px] text-gray-300 md:text-xl animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Plongez dans un univers de divertissement avec notre vaste bibliothèque de jeux PC. Des aventures épiques
              aux défis stratégiques, trouvez votre prochaine obsession.
            </p>
            <div
              className="flex flex-col gap-2 min-[400px]:flex-row justify-center animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Link
                href="/jeux" // Lien vers la nouvelle page "Jeux"
                className="inline-flex h-10 items-center justify-center rounded-md bg-purple-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-purple-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-purple-500 disabled:pointer-events-none disabled:opacity-50"
              >
                Explorer la Collection
              </Link>
              <Link
                href="#"
                className="inline-flex h-10 items-center justify-center rounded-md border border-gray-700 bg-gray-800 px-8 text-sm font-medium text-gray-50 shadow-sm transition-colors hover:bg-gray-700 hover:text-purple-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-purple-500 disabled:pointer-events-none disabled:opacity-50"
              >
                Comment ça marche ?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-purple-400 animate-fade-in-up">
                Jeux en vedette
              </h2>
              <p
                className="max-w-[900px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                Découvrez les jeux les plus populaires et les plus récents disponibles au téléchargement.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
            {games.slice(0, 6).map((game, index) => (
              <div key={game.id} style={{ animationDelay: `${0.2 + index * 0.1}s` }} className="animate-fade-in-up">
                <GameCardWithDownload game={game} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-purple-400 animate-fade-in-up">
                Parcourir par catégorie
              </h2>
              <p
                className="max-w-[900px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                Trouvez facilement des jeux par genre.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                href="#"
                className="flex flex-col items-center justify-center gap-2 p-4 border border-gray-700 rounded-lg bg-gray-800 transition-all duration-300 hover:bg-gray-700 hover:scale-105 text-gray-50 hover:text-purple-400 animate-fade-in-up"
                style={{ animationDelay: `${0.2 + index * 0.05}s` }}
              >
                <span className="text-4xl">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
