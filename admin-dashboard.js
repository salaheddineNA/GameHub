// Variables globales pour le dashboard admin
let currentEditingGame = null
let currentEditingCategory = null
let deleteCallback = null
const SESSION_STORAGE_CURRENT_USER_KEY = "currentUser" // Declaration of SESSION_STORAGE_CURRENT_USER_KEY

// Declaration of functions that were previously undeclared
function getCurrentUser() {
  return JSON.parse(sessionStorage.getItem(SESSION_STORAGE_CURRENT_USER_KEY))
}

function getGames() {
  return JSON.parse(localStorage.getItem("games") || "[]")
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]")
}

function getCategories() {
  return JSON.parse(localStorage.getItem("categories") || "[]")
}

function getContactMessages() {
  return JSON.parse(localStorage.getItem("contactMessages") || "[]")
}

function saveGames(games) {
  localStorage.setItem("games", JSON.stringify(games))
}

function saveCategories(categories) {
  localStorage.setItem("categories", JSON.stringify(categories))
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users))
}

function saveContactMessages(messages) {
  localStorage.setItem("contactMessages", JSON.stringify(messages))
}

// Vérification de l'accès admin
function checkAdminAccess() {
  const currentUser = getCurrentUser()
  if (!currentUser || currentUser.email !== "admin@gamehub.com") {
    alert("Accès non autorisé. Redirection vers la page de connexion.")
    window.location.href = "index.html#login"
    return false
  }
  return true
}

// Initialisation du dashboard
document.addEventListener("DOMContentLoaded", () => {
  if (!checkAdminAccess()) return

  updateStats()
  renderGamesTable()
  renderCategoriesTable()
  renderUsersTable()
  renderMessages()

  // Event listeners pour les onglets
  document.querySelectorAll(".admin-tab-button").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab
      showAdminTab(tab)
    })
  })

  // Event listeners pour les boutons
  document.getElementById("admin-logout").addEventListener("click", handleAdminLogout)
  document.getElementById("add-game-btn").addEventListener("click", () => openGameModal())
  document.getElementById("add-category-btn").addEventListener("click", () => openCategoryModal())
  document.getElementById("mark-all-read-btn").addEventListener("click", markAllMessagesAsRead)

  // Event listeners pour les formulaires
  document.getElementById("game-form").addEventListener("submit", handleGameSubmit)
  document.getElementById("category-form").addEventListener("submit", handleCategorySubmit)
})

// Gestion des onglets
function showAdminTab(tabName) {
  // Mettre à jour les boutons d'onglets
  document.querySelectorAll(".admin-tab-button").forEach((button) => {
    if (button.dataset.tab === tabName) {
      button.classList.add("active")
    } else {
      button.classList.remove("active")
    }
  })

  // Mettre à jour le contenu des onglets
  document.querySelectorAll(".admin-tab-content").forEach((content) => {
    content.classList.remove("active")
  })
  document.getElementById(`tab-${tabName}`).classList.add("active")

  // Rafraîchir le contenu selon l'onglet
  switch (tabName) {
    case "games":
      renderGamesTable()
      break
    case "categories":
      renderCategoriesTable()
      break
    case "users":
      renderUsersTable()
      break
    case "messages":
      renderMessages()
      break
  }
}

// Mise à jour des statistiques
function updateStats() {
  const games = getGames()
  const users = getUsers()
  const categories = getCategories()
  const messages = getContactMessages()

  document.getElementById("total-games").textContent = games.length
  document.getElementById("total-users").textContent = users.length
  document.getElementById("total-categories").textContent = categories.length
  document.getElementById("total-messages").textContent = messages.filter((m) => !m.read).length
}

// Gestion des jeux
function renderGamesTable() {
  const games = getGames()
  const tbody = document.getElementById("games-table-body")

  tbody.innerHTML = games
    .map(
      (game) => `
        <tr>
            <td>${game.id}</td>
            <td>${game.title}</td>
            <td>${game.category}</td>
            <td>
                <div class="action-buttons">
                    <button class="icon-button edit" onclick="editGame(${game.id})" title="Modifier">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="icon-button delete" onclick="deleteGame(${game.id})" title="Supprimer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                    </button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("")
}

function openGameModal(game = null) {
  currentEditingGame = game
  const modal = document.getElementById("game-modal")
  const title = document.getElementById("game-modal-title")
  const form = document.getElementById("game-form")

  // Remplir les options de catégories
  const categorySelect = document.getElementById("game-category")
  const categories = getCategories()
  categorySelect.innerHTML = categories
    .map((cat) => `<option value="${cat.name}">${cat.icon} ${cat.name}</option>`)
    .join("")

  if (game) {
    title.textContent = "Modifier le jeu"
    document.getElementById("game-title").value = game.title
    document.getElementById("game-description").value = game.description
    document.getElementById("game-image").value = game.image
    document.getElementById("game-category").value = game.category
    document.getElementById("game-screenshots").value = game.screenshots.join(", ")
  } else {
    title.textContent = "Ajouter un jeu"
    form.reset()
    document.getElementById("game-screenshots").value =
      "/placeholder.svg?height=400&width=600&text=Screenshot+1, /placeholder.svg?height=400&width=600&text=Screenshot+2, /placeholder.svg?height=400&width=600&text=Screenshot+3"
  }

  modal.classList.remove("hidden")
}

function closeGameModal() {
  document.getElementById("game-modal").classList.add("hidden")
  currentEditingGame = null
}

function handleGameSubmit(e) {
  e.preventDefault()

  const title = document.getElementById("game-title").value
  const description = document.getElementById("game-description").value
  const image = document.getElementById("game-image").value
  const category = document.getElementById("game-category").value
  const screenshots = document
    .getElementById("game-screenshots")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean)

  const games = getGames()

  if (currentEditingGame) {
    // Modifier un jeu existant
    const index = games.findIndex((g) => g.id === currentEditingGame.id)
    if (index !== -1) {
      games[index] = {
        ...games[index],
        title,
        description,
        image,
        category,
        screenshots,
      }
    }
  } else {
    // Ajouter un nouveau jeu
    const newId = games.length > 0 ? Math.max(...games.map((g) => g.id)) + 1 : 1
    games.push({
      id: newId,
      title,
      description,
      image,
      category,
      screenshots,
    })
  }

  saveGames(games)
  closeGameModal()
  renderGamesTable()
  updateStats()
}

function editGame(gameId) {
  const games = getGames()
  const game = games.find((g) => g.id === gameId)
  if (game) {
    openGameModal(game)
  }
}

function deleteGame(gameId) {
  const games = getGames()
  const game = games.find((g) => g.id === gameId)
  if (game) {
    showDeleteModal(`Êtes-vous sûr de vouloir supprimer le jeu "${game.title}" ?`, () => {
      const updatedGames = games.filter((g) => g.id !== gameId)
      saveGames(updatedGames)
      renderGamesTable()
      updateStats()
    })
  }
}

// Gestion des catégories
function renderCategoriesTable() {
  const categories = getCategories()
  const games = getGames()
  const tbody = document.getElementById("categories-table-body")

  tbody.innerHTML = categories
    .map((category) => {
      const gameCount = games.filter((g) => g.category === category.name).length
      return `
            <tr>
                <td>${category.name}</td>
                <td>${category.icon}</td>
                <td>${gameCount}</td>
                <td>
                    <div class="action-buttons">
                        <button class="icon-button edit" onclick="editCategory('${category.name}')" title="Modifier">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button class="icon-button delete" onclick="deleteCategory('${category.name}')" title="Supprimer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `
    })
    .join("")
}

function openCategoryModal(category = null) {
  currentEditingCategory = category
  const modal = document.getElementById("category-modal")
  const title = document.getElementById("category-modal-title")
  const form = document.getElementById("category-form")

  if (category) {
    title.textContent = "Modifier la catégorie"
    document.getElementById("category-name").value = category.name
    document.getElementById("category-icon").value = category.icon
  } else {
    title.textContent = "Ajouter une catégorie"
    form.reset()
  }

  modal.classList.remove("hidden")
}

function closeCategoryModal() {
  document.getElementById("category-modal").classList.add("hidden")
  currentEditingCategory = null
}

function handleCategorySubmit(e) {
  e.preventDefault()

  const name = document.getElementById("category-name").value
  const icon = document.getElementById("category-icon").value

  const categories = getCategories()

  if (currentEditingCategory) {
    // Modifier une catégorie existante
    const index = categories.findIndex((c) => c.name === currentEditingCategory.name)
    if (index !== -1) {
      const oldName = categories[index].name
      categories[index] = { name, icon }

      // Mettre à jour les jeux qui utilisent cette catégorie
      if (oldName !== name) {
        const games = getGames()
        games.forEach((game) => {
          if (game.category === oldName) {
            game.category = name
          }
        })
        saveGames(games)
      }
    }
  } else {
    // Ajouter une nouvelle catégorie
    if (categories.some((c) => c.name === name)) {
      alert("Une catégorie avec ce nom existe déjà.")
      return
    }
    categories.push({ name, icon })
  }

  saveCategories(categories)
  closeCategoryModal()
  renderCategoriesTable()
  updateStats()
}

function editCategory(categoryName) {
  const categories = getCategories()
  const category = categories.find((c) => c.name === categoryName)
  if (category) {
    openCategoryModal(category)
  }
}

function deleteCategory(categoryName) {
  const games = getGames()
  const gamesInCategory = games.filter((g) => g.category === categoryName)

  if (gamesInCategory.length > 0) {
    alert(`Impossible de supprimer cette catégorie car ${gamesInCategory.length} jeu(x) l'utilisent.`)
    return
  }

  showDeleteModal(`Êtes-vous sûr de vouloir supprimer la catégorie "${categoryName}" ?`, () => {
    const categories = getCategories()
    const updatedCategories = categories.filter((c) => c.name !== categoryName)
    saveCategories(updatedCategories)
    renderCategoriesTable()
    updateStats()
  })
}

// Gestion des utilisateurs
function renderUsersTable() {
  const users = getUsers()
  const games = getGames()
  const tbody = document.getElementById("users-table-body")

  tbody.innerHTML = users
    .map((user) => {
      const downloadedGameIds = JSON.parse(localStorage.getItem(`downloaded_games_${user.username}`) || "[]")
      const downloadedGames = games.filter((g) => downloadedGameIds.includes(g.id))

      return `
            <tr>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>
                    <button class="button secondary" onclick="showUserGames('${user.username}')">
                        ${downloadedGames.length} jeu(x)
                    </button>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="icon-button delete" onclick="deleteUser('${user.username}')" title="Supprimer utilisateur">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `
    })
    .join("")
}

function showUserGames(username) {
  const games = getGames()
  const downloadedGameIds = JSON.parse(localStorage.getItem(`downloaded_games_${username}`) || "[]")
  const downloadedGames = games.filter((g) => downloadedGameIds.includes(g.id))

  if (downloadedGames.length === 0) {
    alert(`${username} n'a téléchargé aucun jeu.`)
    return
  }

  const gamesList = downloadedGames.map((g) => `• ${g.title}`).join("\n")
  alert(`Jeux téléchargés par ${username}:\n\n${gamesList}`)
}

function deleteUser(username) {
  showDeleteModal(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${username}" ?`, () => {
    const users = getUsers()
    const updatedUsers = users.filter((u) => u.username !== username)
    saveUsers(updatedUsers)

    // Supprimer aussi les jeux téléchargés de cet utilisateur
    localStorage.removeItem(`downloaded_games_${username}`)

    renderUsersTable()
    updateStats()
  })
}

// Gestion des messages
function renderMessages() {
  const messages = getContactMessages().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  const container = document.getElementById("messages-container")

  if (messages.length === 0) {
    container.innerHTML =
      '<p style="text-align: center; color: var(--muted-foreground); padding: 2rem;">Aucun message reçu.</p>'
    return
  }

  container.innerHTML = messages
    .map(
      (message) => `
        <div class="message-card ${!message.read ? "unread" : ""}">
            <div class="message-header">
                <span class="message-sender">${message.name} (${message.email})</span>
                <span class="message-date">${new Date(message.timestamp).toLocaleString("fr-FR")}</span>
            </div>
            <div class="message-subject">${message.subject}</div>
            <div class="message-content">${message.message}</div>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                ${!message.read ? `<button class="button secondary" onclick="markMessageAsRead(${message.id})">Marquer comme lu</button>` : ""}
                <button class="button destructive" onclick="deleteMessage(${message.id})">Supprimer</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function markMessageAsRead(messageId) {
  const messages = getContactMessages()
  const message = messages.find((m) => m.id === messageId)
  if (message) {
    message.read = true
    saveContactMessages(messages)
    renderMessages()
    updateStats()
  }
}

function markAllMessagesAsRead() {
  const messages = getContactMessages()
  messages.forEach((message) => (message.read = true))
  saveContactMessages(messages)
  renderMessages()
  updateStats()
}

function deleteMessage(messageId) {
  showDeleteModal("Êtes-vous sûr de vouloir supprimer ce message ?", () => {
    const messages = getContactMessages()
    const updatedMessages = messages.filter((m) => m.id !== messageId)
    saveContactMessages(updatedMessages)
    renderMessages()
    updateStats()
  })
}

// Modal de confirmation de suppression
function showDeleteModal(message, callback) {
  document.getElementById("delete-message").textContent = message
  document.getElementById("delete-modal").classList.remove("hidden")

  deleteCallback = callback

  document.getElementById("confirm-delete").onclick = () => {
    if (deleteCallback) {
      deleteCallback()
      deleteCallback = null
    }
    closeDeleteModal()
  }
}

function closeDeleteModal() {
  document.getElementById("delete-modal").classList.add("hidden")
  deleteCallback = null
}

// Déconnexion admin
function handleAdminLogout() {
  sessionStorage.removeItem(SESSION_STORAGE_CURRENT_USER_KEY)
  window.location.href = "index.html"
}
