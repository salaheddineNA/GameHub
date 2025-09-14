// Define the Game interface
export interface Game {
  id: number
  title: string
  description: string
  image: string
  category: string
  screenshots: string[] // Added for multiple images
}

// Default hardcoded games list (used if localStorage is empty)
const defaultGames: Game[] = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    description: "An open-world, action-adventure story set in Night City.",
    image: "/placeholder.svg?height=300&width=400&text=Cyberpunk+2077+Main",
    category: "RPG",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Cyberpunk+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Cyberpunk+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Cyberpunk+Screenshot+3",
    ],
  },
  {
    id: 2,
    title: "Grand Theft Auto V",
    description: "Explore the sprawling world of Los Santos and Blaine County.",
    image: "/placeholder.svg?height=300&width=400&text=GTA+V+Main",
    category: "Action",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=GTA+V+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=GTA+V+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=GTA+V+Screenshot+3",
    ],
  },
  {
    id: 3,
    title: "The Witcher 3: Wild Hunt",
    description: "A story-driven open world RPG set in a dark fantasy universe.",
    image: "/placeholder.svg?height=300&width=400&text=The+Witcher+3+Main",
    category: "RPG",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Witcher+3+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Witcher+3+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Witcher+3+Screenshot+3",
    ],
  },
  {
    id: 4,
    title: "Red Dead Redemption 2",
    description: "An epic tale of life in America's unforgiving heartland.",
    image: "/placeholder.svg?height=300&width=400&text=RDR2+Main",
    category: "Adventure",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=RDR2+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=RDR2+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=RDR2+Screenshot+3",
    ],
  },
  {
    id: 5,
    title: "Valorant",
    description: "A 5v5 character-based tactical shooter.",
    image: "/placeholder.svg?height=300&width=400&text=Valorant+Main",
    category: "FPS",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Valorant+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Valorant+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Valorant+Screenshot+3",
    ],
  },
  {
    id: 6,
    title: "Minecraft",
    description: "Explore infinite worlds and build anything from the simplest of homes to the grandest of castles.",
    image: "/placeholder.svg?height=300&width=400&text=Minecraft+Main",
    category: "Sandbox",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Minecraft+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Minecraft+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Minecraft+Screenshot+3",
    ],
  },
  {
    id: 7,
    title: "Apex Legends",
    description: "A free-to-play battle royale-hero shooter game.",
    image: "/placeholder.svg?height=300&width=400&text=Apex+Legends+Main",
    category: "FPS",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Apex+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Apex+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Apex+Screenshot+3",
    ],
  },
  {
    id: 8,
    title: "League of Legends",
    description:
      "A fast-paced, competitive online game that blends the speed and intensity of an RTS with RPG elements.",
    image: "/placeholder.svg?height=300&width=400&text=League+of+Legends+Main",
    category: "MOBA",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=LoL+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=LoL+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=LoL+Screenshot+3",
    ],
  },
  {
    id: 9,
    title: "Overwatch 2",
    description: "A vibrant, optimistic future where heroes clash in 5v5 combat.",
    image: "/placeholder.svg?height=300&width=400&text=Overwatch+2+Main",
    category: "FPS",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Overwatch+2+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Overwatch+2+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Overwatch+2+Screenshot+3",
    ],
  },
  {
    id: 10,
    title: "Elden Ring",
    description: "A fantasy action RPG adventure set in a vast, sprawling world.",
    image: "/placeholder.svg?height=300&width=400&text=Elden+Ring+Main",
    category: "RPG",
    screenshots: [
      "/placeholder.svg?height=400&width=600&text=Elden+Ring+Screenshot+1",
      "/placeholder.svg?height=400&width=600&text=Elden+Ring+Screenshot+2",
      "/placeholder.svg?height=400&width=600&text=Elden+Ring+Screenshot+3",
    ],
  },
]

const LOCAL_STORAGE_GAMES_KEY = "gamehub_all_games"

// Function to get games from localStorage or default
export function getGamesFromLocalStorage(): Game[] {
  if (typeof window === "undefined") {
    return defaultGames // Return default on server-side
  }
  try {
    const storedGames = localStorage.getItem(LOCAL_STORAGE_GAMES_KEY)
    if (storedGames) {
      return JSON.parse(storedGames)
    }
  } catch (error) {
    console.error("Failed to parse games from localStorage:", error)
  }
  // If no games in localStorage or parsing failed, initialize with default games
  // and save them to localStorage for future use.
  saveGamesToLocalStorage(defaultGames) // This will also dispatch 'storage' event
  return defaultGames
}

// Function to save games to localStorage
export function saveGamesToLocalStorage(games: Game[]): void {
  if (typeof window === "undefined") {
    return // Do nothing on server-side
  }
  try {
    localStorage.setItem(LOCAL_STORAGE_GAMES_KEY, JSON.stringify(games))
    window.dispatchEvent(new Event("storage")) // Notify other tabs/windows
  } catch (error) {
    console.error("Failed to save games to localStorage:", error)
  }
}

// Function to get categories from localStorage or default
export function getCategoriesFromLocalStorage() {
  if (typeof window === "undefined") {
    return categories // Return default on server-side
  }
  try {
    const storedCategories = localStorage.getItem("gamehub_categories_html_js")
    if (storedCategories) {
      return JSON.parse(storedCategories)
    }
  } catch (error) {
    console.error("Failed to parse categories from localStorage:", error)
  }
  // If no categories in localStorage or parsing failed, initialize with default categories
  localStorage.setItem("gamehub_categories_html_js", JSON.stringify(categories))
  return categories
}

// Function to save categories to localStorage
export function saveCategoriesToLocalStorage(categoriesToSave: typeof categories): void {
  if (typeof window === "undefined") {
    return // Do nothing on server-side
  }
  try {
    localStorage.setItem("gamehub_categories_html_js", JSON.stringify(categoriesToSave))
    window.dispatchEvent(new Event("storage")) // Notify other tabs/windows
  } catch (error) {
    console.error("Failed to save categories to localStorage:", error)
  }
}

// We no longer export `allGames` as a direct variable.
// Components will now call `getGamesFromLocalStorage()` directly.

export const categories = [
  { name: "Action", icon: "🔫" },
  { name: "Adventure", icon: "🗺️" },
  { name: "RPG", icon: "⚔️" },
  { name: "Strategy", icon: "🧠" },
  { name: "Simulation", icon: "🏗️" },
  { name: "Sports", icon: "⚽" },
  { name: "FPS", icon: "🎯" },
  { name: "Indie", icon: "✨" },
  { name: "MOBA", icon: "🛡️" },
  { name: "Sandbox", icon: "🧱" },
]
