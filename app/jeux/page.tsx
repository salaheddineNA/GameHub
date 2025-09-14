"use client" // Rendre ce composant client pour utiliser useState et useEffect

import { useState, useEffect } from "react"
import { GameCardWithDownload } from "@/components/game-card-with-download"
import { getGamesFromLocalStorage, getCategoriesFromLocalStorage, type Game } from "@/lib/data" // Importer getCategoriesFromLocalStorage
import { Button } from "@/components/ui/button" // Importer le composant Button
import { useSearchParams } from "next/navigation" // Import useSearchParams

export default function JeuxPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || null

  const [allCurrentGames, setAllCurrentGames] = useState<Game[]>([]) // State for all games
  const [categories, setCategories] = useState(getCategoriesFromLocalStorage()) // State for categories
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory)
  const [filteredGames, setFilteredGames] = useState<Game[]>([])

  // Load games and categories and set up storage listener
  useEffect(() => {
    const loadAndSetData = () => {
      const gamesData = getGamesFromLocalStorage()
      const categoriesData = getCategoriesFromLocalStorage()
      setAllCurrentGames(gamesData)
      setCategories(categoriesData)
    }

    loadAndSetData() // Initial load

    const handleStorageChange = () => {
      loadAndSetData() // Reload on storage change
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  // Update selectedCategory if URL search param changes
  useEffect(() => {
    const currentCategory = searchParams.get("category") || null
    setSelectedCategory(currentCategory)
  }, [searchParams])

  // Filter games whenever allCurrentGames or selectedCategory changes
  useEffect(() => {
    if (selectedCategory && selectedCategory !== "Tout") {
      setFilteredGames(allCurrentGames.filter((game) => game.category === selectedCategory))
    } else {
      setFilteredGames(allCurrentGames)
    }
  }, [selectedCategory, allCurrentGames]) // Depend on allCurrentGames

  const handleCategoryClick = (categoryName: string | null) => {
    setSelectedCategory(categoryName)
    // Optionally update URL to reflect selected category
    const newSearchParams = new URLSearchParams(searchParams.toString())
    if (categoryName) {
      newSearchParams.set("category", categoryName)
    } else {
      newSearchParams.delete("category")
    }
    window.history.replaceState(null, "", `?${newSearchParams.toString()}`)
  }

  return (
    <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 bg-gray-950 text-gray-50">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-purple-400 animate-fade-in-up">
          Tous nos jeux
        </h1>
        <p
          className="max-w-[900px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          Découvrez l'intégralité de notre collection de jeux PC, des classiques intemporels aux dernières nouveautés.
        </p>
      </div>

      {/* Section pour le menu de catégories (filtre) */}
      <section className="w-full py-8 bg-gray-900 rounded-lg mb-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl text-purple-400 animate-fade-in-up">
              Filtrer par catégorie
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              onClick={() => handleCategoryClick(null)}
              variant={selectedCategory === null ? "default" : "outline"}
              className={`transition-colors duration-200 ${
                selectedCategory === null
                  ? "bg-purple-600 text-white hover:bg-purple-700"
                  : "bg-gray-800 border-gray-700 text-gray-50 hover:bg-gray-700 hover:text-purple-400"
              }`}
            >
              Tout voir
            </Button>
            {categories.map((category) => (
              <Button
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                variant={selectedCategory === category.name ? "default" : "outline"}
                className={`transition-colors duration-200 ${
                  selectedCategory === category.name
                    ? "bg-purple-600 text-white hover:bg-purple-700"
                    : "bg-gray-800 border-gray-700 text-gray-50 hover:bg-gray-700 hover:text-purple-400"
                }`}
              >
                {category.icon} {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Affichage des jeux filtrés */}
      <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
        {filteredGames.length > 0 ? (
          filteredGames.map((game, index) => (
            <div key={game.id} style={{ animationDelay: `${0.2 + index * 0.05}s` }} className="animate-fade-in-up">
              <GameCardWithDownload game={game} />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-8">
            <p className="text-gray-400 text-lg">Aucun jeu trouvé pour cette catégorie.</p>
          </div>
        )}
      </div>
    </div>
  )
}
