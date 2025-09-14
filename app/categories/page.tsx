"use client"
import { getCategoriesFromLocalStorage } from "@/lib/data" // Import getCategoriesFromLocalStorage
import { useRouter } from "next/navigation" // Import useRouter for navigation
import { Button } from "@/components/ui/button" // Import Button for styling
import { useState, useEffect } from "react"

export default function CategoriesPage() {
  const router = useRouter()
  const [categories, setCategories] = useState(getCategoriesFromLocalStorage())

  useEffect(() => {
    const handleStorageChange = () => {
      setCategories(getCategoriesFromLocalStorage())
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const handleCategoryClick = (categoryName: string) => {
    // Navigate to the /jeux page with the selected category as a query parameter
    router.push(`/jeux?category=${encodeURIComponent(categoryName)}`)
  }

  return (
    <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 bg-gray-950 text-gray-50">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-purple-400 animate-fade-in-up">
          Explorer les Catégories
        </h1>
        <p
          className="max-w-[900px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          Plongez dans notre vaste collection de jeux en explorant par genre.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categories.map((category, index) => (
          <Button
            key={category.name}
            onClick={() => handleCategoryClick(category.name)}
            className="flex flex-col items-center justify-center gap-2 p-4 h-auto min-h-[120px] border border-gray-700 rounded-lg bg-gray-800 transition-all duration-300 hover:bg-gray-700 hover:scale-105 text-gray-50 hover:text-purple-400 animate-fade-in-up"
            style={{ animationDelay: `${0.2 + index * 0.05}s` }}
            variant="outline" // Use outline variant for consistent styling
          >
            <span className="text-5xl">{category.icon}</span>
            <span className="font-medium text-lg mt-2">{category.name}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}
