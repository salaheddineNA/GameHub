"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getGamesFromLocalStorage, saveGamesToLocalStorage, categories, type Game } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlusCircle, Edit, Trash2, LogOut, Users, Mail, Grid3X3, Gamepad2 } from "lucide-react"

// Types
interface User {
  username: string
  email: string
  password: string
}

interface ContactMessage {
  id: number
  name: string
  email: string
  subject: string
  message: string
  timestamp: string
  read: boolean
}

interface Category {
  name: string
  icon: string
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const [games, setGames] = useState<Game[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [adminCategories, setAdminCategories] = useState<Category[]>([])

  // Dialog states
  const [isAddEditGameDialogOpen, setIsAddEditGameDialogOpen] = useState(false)
  const [isAddEditCategoryDialogOpen, setIsAddEditCategoryDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  // Editing states
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deleteCallback, setDeleteCallback] = useState<(() => void) | null>(null)
  const [deleteMessage, setDeleteMessage] = useState("")

  // Form states
  const [formTitle, setFormTitle] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [formImage, setFormImage] = useState("")
  const [formCategory, setFormCategory] = useState("")
  const [formScreenshots, setFormScreenshots] = useState("")
  const [formCategoryName, setFormCategoryName] = useState("")
  const [formCategoryIcon, setFormCategoryIcon] = useState("")

  // Stats
  const [stats, setStats] = useState({
    totalGames: 0,
    totalUsers: 0,
    totalCategories: 0,
    unreadMessages: 0,
  })

  useEffect(() => {
    // Check admin status
    const isAdmin = localStorage.getItem("isAdmin")
    if (isAdmin !== "true") {
      router.push("/login")
    } else {
      loadAllData()
    }

    // Listen for storage changes
    const handleStorageChange = () => {
      loadAllData()
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [router])

  const loadAllData = () => {
    // Load games
    const gamesData = getGamesFromLocalStorage()
    setGames(gamesData)

    // Load users
    const usersData = JSON.parse(localStorage.getItem("gamehub_users_html_js") || "[]")
    setUsers(usersData)

    // Load messages
    const messagesData = JSON.parse(localStorage.getItem("gamehub_contact_messages_html_js") || "[]")
    setMessages(messagesData)

    // Load categories
    const categoriesData = JSON.parse(localStorage.getItem("gamehub_categories_html_js") || JSON.stringify(categories))
    setAdminCategories(categoriesData)

    // Update stats
    setStats({
      totalGames: gamesData.length,
      totalUsers: usersData.length,
      totalCategories: categoriesData.length,
      unreadMessages: messagesData.filter((m: ContactMessage) => !m.read).length,
    })
  }

  // Game management
  const handleAddGame = () => {
    setEditingGame(null)
    resetGameForm()
    setIsAddEditGameDialogOpen(true)
  }

  const handleEditGame = (game: Game) => {
    setEditingGame(game)
    setFormTitle(game.title)
    setFormDescription(game.description)
    setFormImage(game.image)
    setFormCategory(game.category)
    setFormScreenshots(game.screenshots.join(", "))
    setIsAddEditGameDialogOpen(true)
  }

  const resetGameForm = () => {
    setFormTitle("")
    setFormDescription("")
    setFormImage("")
    setFormCategory("")
    setFormScreenshots(
      "/placeholder.svg?height=400&width=600&text=Screenshot+1, /placeholder.svg?height=400&width=600&text=Screenshot+2, /placeholder.svg?height=400&width=600&text=Screenshot+3",
    )
  }

  const handleSaveGame = (event: React.FormEvent) => {
    event.preventDefault()
    const newScreenshots = formScreenshots
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)

    if (editingGame) {
      // Update existing game
      const updatedGames = games.map((game) =>
        game.id === editingGame.id
          ? {
              ...game,
              title: formTitle,
              description: formDescription,
              image: formImage,
              category: formCategory,
              screenshots: newScreenshots,
            }
          : game,
      )
      saveGamesToLocalStorage(updatedGames)
      setGames(updatedGames)
    } else {
      // Add new game
      const newId = games.length > 0 ? Math.max(...games.map((g) => g.id)) + 1 : 1
      const newGame: Game = {
        id: newId,
        title: formTitle,
        description: formDescription,
        image: formImage,
        category: formCategory,
        screenshots: newScreenshots,
      }
      const updatedGames = [...games, newGame]
      saveGamesToLocalStorage(updatedGames)
      setGames(updatedGames)
    }
    setIsAddEditGameDialogOpen(false)
    loadAllData()
  }

  const handleDeleteGame = (id: number) => {
    const game = games.find((g) => g.id === id)
    if (game) {
      setDeleteMessage(`Êtes-vous sûr de vouloir supprimer le jeu "${game.title}" ?`)
      setDeleteCallback(() => () => {
        const updatedGames = games.filter((game) => game.id !== id)
        saveGamesToLocalStorage(updatedGames)
        setGames(updatedGames)
        loadAllData()
      })
      setIsDeleteDialogOpen(true)
    }
  }

  // Category management
  const handleAddCategory = () => {
    setEditingCategory(null)
    setFormCategoryName("")
    setFormCategoryIcon("")
    setIsAddEditCategoryDialogOpen(true)
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category)
    setFormCategoryName(category.name)
    setFormCategoryIcon(category.icon)
    setIsAddEditCategoryDialogOpen(true)
  }

  const handleSaveCategory = (event: React.FormEvent) => {
    event.preventDefault()

    if (editingCategory) {
      // Update existing category
      const oldName = editingCategory.name
      const updatedCategories = adminCategories.map((cat) =>
        cat.name === oldName ? { name: formCategoryName, icon: formCategoryIcon } : cat,
      )

      // Update games that use this category
      if (oldName !== formCategoryName) {
        const updatedGames = games.map((game) =>
          game.category === oldName ? { ...game, category: formCategoryName } : game,
        )
        saveGamesToLocalStorage(updatedGames)
        setGames(updatedGames)
      }

      localStorage.setItem("gamehub_categories_html_js", JSON.stringify(updatedCategories))
      setAdminCategories(updatedCategories)
    } else {
      // Add new category
      if (adminCategories.some((cat) => cat.name === formCategoryName)) {
        alert("Une catégorie avec ce nom existe déjà.")
        return
      }
      const newCategory = { name: formCategoryName, icon: formCategoryIcon }
      const updatedCategories = [...adminCategories, newCategory]
      localStorage.setItem("gamehub_categories_html_js", JSON.stringify(updatedCategories))
      setAdminCategories(updatedCategories)
    }

    setIsAddEditCategoryDialogOpen(false)
    loadAllData()
  }

  const handleDeleteCategory = (categoryName: string) => {
    const gamesInCategory = games.filter((g) => g.category === categoryName)
    if (gamesInCategory.length > 0) {
      alert(`Impossible de supprimer cette catégorie car ${gamesInCategory.length} jeu(x) l'utilisent.`)
      return
    }

    setDeleteMessage(`Êtes-vous sûr de vouloir supprimer la catégorie "${categoryName}" ?`)
    setDeleteCallback(() => () => {
      const updatedCategories = adminCategories.filter((cat) => cat.name !== categoryName)
      localStorage.setItem("gamehub_categories_html_js", JSON.stringify(updatedCategories))
      setAdminCategories(updatedCategories)
      loadAllData()
    })
    setIsDeleteDialogOpen(true)
  }

  // User management
  const handleDeleteUser = (username: string) => {
    setDeleteMessage(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${username}" ?`)
    setDeleteCallback(() => () => {
      const updatedUsers = users.filter((u) => u.username !== username)
      localStorage.setItem("gamehub_users_html_js", JSON.stringify(updatedUsers))
      localStorage.removeItem(`downloaded_games_${username}`)
      setUsers(updatedUsers)
      loadAllData()
    })
    setIsDeleteDialogOpen(true)
  }

  const showUserGames = (username: string) => {
    const downloadedGameIds = JSON.parse(localStorage.getItem(`downloaded_games_${username}`) || "[]")
    const downloadedGames = games.filter((g) => downloadedGameIds.includes(g.id))

    if (downloadedGames.length === 0) {
      alert(`${username} n'a téléchargé aucun jeu.`)
      return
    }

    const gamesList = downloadedGames.map((g) => `• ${g.title}`).join("\n")
    alert(`Jeux téléchargés par ${username}:\n\n${gamesList}`)
  }

  // Message management
  const markMessageAsRead = (messageId: number) => {
    const updatedMessages = messages.map((msg) => (msg.id === messageId ? { ...msg, read: true } : msg))
    localStorage.setItem("gamehub_contact_messages_html_js", JSON.stringify(updatedMessages))
    setMessages(updatedMessages)
    loadAllData()
  }

  const markAllMessagesAsRead = () => {
    const updatedMessages = messages.map((msg) => ({ ...msg, read: true }))
    localStorage.setItem("gamehub_contact_messages_html_js", JSON.stringify(updatedMessages))
    setMessages(updatedMessages)
    loadAllData()
  }

  const handleDeleteMessage = (messageId: number) => {
    setDeleteMessage("Êtes-vous sûr de vouloir supprimer ce message ?")
    setDeleteCallback(() => () => {
      const updatedMessages = messages.filter((msg) => msg.id !== messageId)
      localStorage.setItem("gamehub_contact_messages_html_js", JSON.stringify(updatedMessages))
      setMessages(updatedMessages)
      loadAllData()
    })
    setIsDeleteDialogOpen(true)
  }

  const handleLogout = () => {
    localStorage.removeItem("username")
    localStorage.removeItem("user_email")
    localStorage.removeItem("user_password")
    localStorage.removeItem("isAdmin")
    router.push("/login")
  }

  const confirmDelete = () => {
    if (deleteCallback) {
      deleteCallback()
      setDeleteCallback(null)
    }
    setIsDeleteDialogOpen(false)
  }

  if (typeof window !== "undefined" && localStorage.getItem("isAdmin") !== "true") {
    return null
  }

  return (
    <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 bg-gray-950 text-gray-50 min-h-[calc(100dvh-14rem)]">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-purple-400">Tableau de Bord Admin</h1>
        <Button onClick={handleLogout} variant="outline" className="bg-red-600 hover:bg-red-700 text-white">
          <LogOut className="mr-2 h-4 w-4" /> Déconnexion Admin
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.totalGames}</div>
            <div className="text-gray-400">Total Jeux</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.totalUsers}</div>
            <div className="text-gray-400">Utilisateurs</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.totalCategories}</div>
            <div className="text-gray-400">Catégories</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">{stats.unreadMessages}</div>
            <div className="text-gray-400">Messages non lus</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="games" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800 border border-gray-700">
          <TabsTrigger value="games" className="data-[state=active]:bg-purple-600">
            <Gamepad2 className="mr-2 h-4 w-4" />
            Jeux
          </TabsTrigger>
          <TabsTrigger value="categories" className="data-[state=active]:bg-purple-600">
            <Grid3X3 className="mr-2 h-4 w-4" />
            Catégories
          </TabsTrigger>
          <TabsTrigger value="users" className="data-[state=active]:bg-purple-600">
            <Users className="mr-2 h-4 w-4" />
            Utilisateurs
          </TabsTrigger>
          <TabsTrigger value="messages" className="data-[state=active]:bg-purple-600">
            <Mail className="mr-2 h-4 w-4" />
            Messages
          </TabsTrigger>
        </TabsList>

        {/* Games Tab */}
        <TabsContent value="games">
          <Card className="bg-gray-900 border-gray-800 text-gray-50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-2xl font-bold text-purple-400">Gestion des Jeux</CardTitle>
              <Button onClick={handleAddGame} className="bg-purple-600 hover:bg-purple-700 text-white">
                <PlusCircle className="mr-2 h-4 w-4" /> Ajouter un jeu
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-800 hover:bg-gray-700">
                    <TableHead className="w-[50px] text-gray-300">ID</TableHead>
                    <TableHead className="text-gray-300">Titre</TableHead>
                    <TableHead className="text-gray-300">Catégorie</TableHead>
                    <TableHead className="text-right text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {games.map((game) => (
                    <TableRow key={game.id} className="border-gray-700 hover:bg-gray-800">
                      <TableCell className="font-medium">{game.id}</TableCell>
                      <TableCell>{game.title}</TableCell>
                      <TableCell>{game.category}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditGame(game)}
                          className="text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteGame(game.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-gray-700 ml-2"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <Card className="bg-gray-900 border-gray-800 text-gray-50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-2xl font-bold text-purple-400">Gestion des Catégories</CardTitle>
              <Button onClick={handleAddCategory} className="bg-purple-600 hover:bg-purple-700 text-white">
                <PlusCircle className="mr-2 h-4 w-4" /> Ajouter une catégorie
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-800 hover:bg-gray-700">
                    <TableHead className="text-gray-300">Nom</TableHead>
                    <TableHead className="text-gray-300">Icône</TableHead>
                    <TableHead className="text-gray-300">Nombre de jeux</TableHead>
                    <TableHead className="text-right text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adminCategories.map((category) => {
                    const gameCount = games.filter((g) => g.category === category.name).length
                    return (
                      <TableRow key={category.name} className="border-gray-700 hover:bg-gray-800">
                        <TableCell className="font-medium">{category.name}</TableCell>
                        <TableCell className="text-2xl">{category.icon}</TableCell>
                        <TableCell>{gameCount}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditCategory(category)}
                            className="text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteCategory(category.name)}
                            className="text-red-400 hover:text-red-300 hover:bg-gray-700 ml-2"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card className="bg-gray-900 border-gray-800 text-gray-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-purple-400">Liste des Utilisateurs</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-800 hover:bg-gray-700">
                    <TableHead className="text-gray-300">Nom d'utilisateur</TableHead>
                    <TableHead className="text-gray-300">Email</TableHead>
                    <TableHead className="text-gray-300">Jeux téléchargés</TableHead>
                    <TableHead className="text-right text-gray-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => {
                    const downloadedGameIds = JSON.parse(
                      localStorage.getItem(`downloaded_games_${user.username}`) || "[]",
                    )
                    const downloadedGames = games.filter((g) => downloadedGameIds.includes(g.id))

                    return (
                      <TableRow key={user.username} className="border-gray-700 hover:bg-gray-800">
                        <TableCell className="font-medium">{user.username}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => showUserGames(user.username)}
                            className="bg-gray-700 hover:bg-gray-600 text-gray-50"
                          >
                            {downloadedGames.length} jeu(x)
                          </Button>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteUser(user.username)}
                            className="text-red-400 hover:text-red-300 hover:bg-gray-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Messages Tab */}
        <TabsContent value="messages">
          <Card className="bg-gray-900 border-gray-800 text-gray-50 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-2xl font-bold text-purple-400">Messages de Contact</CardTitle>
              <Button
                onClick={markAllMessagesAsRead}
                variant="outline"
                className="bg-gray-700 hover:bg-gray-600 text-gray-50"
              >
                Marquer tout comme lu
              </Button>
            </CardHeader>
            <CardContent>
              {messages.length === 0 ? (
                <div className="text-center py-8 text-gray-400">Aucun message reçu.</div>
              ) : (
                <div className="space-y-4">
                  {messages
                    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                    .map((message) => (
                      <Card
                        key={message.id}
                        className={`bg-gray-800 border-gray-700 ${!message.read ? "border-l-4 border-l-purple-400" : ""}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-semibold text-gray-50">
                                {message.name} ({message.email})
                              </div>
                              <div className="text-sm text-gray-400">
                                {new Date(message.timestamp).toLocaleString("fr-FR")}
                              </div>
                            </div>
                            {!message.read && (
                              <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded">Non lu</span>
                            )}
                          </div>
                          <div className="font-medium text-purple-300 mb-2">{message.subject}</div>
                          <div className="text-gray-300 mb-4">{message.message}</div>
                          <div className="flex gap-2">
                            {!message.read && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => markMessageAsRead(message.id)}
                                className="bg-gray-700 hover:bg-gray-600 text-gray-50"
                              >
                                Marquer comme lu
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteMessage(message.id)}
                              className="bg-red-600 hover:bg-red-700 text-white"
                            >
                              Supprimer
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Game Dialog */}
      <Dialog open={isAddEditGameDialogOpen} onOpenChange={setIsAddEditGameDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gray-900 border-gray-800 text-gray-50">
          <DialogHeader>
            <DialogTitle className="text-purple-400">
              {editingGame ? "Modifier le jeu" : "Ajouter un nouveau jeu"}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {editingGame ? "Modifiez les détails du jeu." : "Remplissez les détails pour ajouter un nouveau jeu."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveGame} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Titre
              </Label>
              <Input
                id="title"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-700 text-gray-50"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Textarea
                id="description"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-700 text-gray-50"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="image" className="text-right">
                Image URL
              </Label>
              <Input
                id="image"
                value={formImage}
                onChange={(e) => setFormImage(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-700 text-gray-50"
                placeholder="/placeholder.svg?height=300&width=400&text=Game+Main"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Catégorie
              </Label>
              <Select value={formCategory} onValueChange={setFormCategory} required>
                <SelectTrigger className="col-span-3 bg-gray-800 border-gray-700 text-gray-50">
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700 text-gray-50">
                  {adminCategories.map((cat) => (
                    <SelectItem key={cat.name} value={cat.name}>
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="screenshots" className="text-right">
                Captures d'écran
              </Label>
              <Textarea
                id="screenshots"
                value={formScreenshots}
                onChange={(e) => setFormScreenshots(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-700 text-gray-50"
                placeholder="/placeholder.svg?height=400&width=600&text=Screenshot1, /placeholder.svg?height=400&width=600&text=Screenshot2"
              />
            </div>
            <DialogFooter>
              <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                {editingGame ? "Sauvegarder les modifications" : "Ajouter le jeu"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Category Dialog */}
      <Dialog open={isAddEditCategoryDialogOpen} onOpenChange={setIsAddEditCategoryDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-800 text-gray-50">
          <DialogHeader>
            <DialogTitle className="text-purple-400">
              {editingCategory ? "Modifier la catégorie" : "Ajouter une nouvelle catégorie"}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {editingCategory
                ? "Modifiez les détails de la catégorie."
                : "Remplissez les détails pour ajouter une nouvelle catégorie."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveCategory} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category-name" className="text-right">
                Nom
              </Label>
              <Input
                id="category-name"
                value={formCategoryName}
                onChange={(e) => setFormCategoryName(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-700 text-gray-50"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category-icon" className="text-right">
                Icône
              </Label>
              <Input
                id="category-icon"
                value={formCategoryIcon}
                onChange={(e) => setFormCategoryIcon(e.target.value)}
                className="col-span-3 bg-gray-800 border-gray-700 text-gray-50"
                placeholder="🎮"
                required
              />
            </div>
            <DialogFooter>
              <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white">
                {editingCategory ? "Sauvegarder les modifications" : "Ajouter la catégorie"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-800 text-gray-50">
          <DialogHeader>
            <DialogTitle className="text-red-400">Confirmer la suppression</DialogTitle>
            <DialogDescription className="text-gray-400">{deleteMessage}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              className="bg-gray-700 hover:bg-gray-600 text-gray-50"
            >
              Annuler
            </Button>
            <Button onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white">
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
