// --- Data (Simulated Backend) ---
const LOCAL_STORAGE_GAMES_KEY = "gamehub_all_games_html_js"
const LOCAL_STORAGE_USERS_KEY = "gamehub_users_html_js"
const SESSION_STORAGE_CURRENT_USER_KEY = "gamehub_current_user_html_js"
const LOCAL_STORAGE_CATEGORIES_KEY = "gamehub_categories_html_js"
const LOCAL_STORAGE_MESSAGES_KEY = "gamehub_contact_messages_html_js"

const defaultGames = [
  {
    id: 1,
    title: "Cyberpunk 2077 666666666666666",
    description: "An open-world, action-adventure story set in Night City.gggggggggggggggg",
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

let categories = getCategories()

// --- Utility Functions for localStorage ---
function getGames() {
  try {
    const storedGames = localStorage.getItem(LOCAL_STORAGE_GAMES_KEY)
    if (storedGames) {
      return JSON.parse(storedGames)
    }
  } catch (e) {
    console.error("Error parsing games from localStorage:", e)
  }
  // If no games or error, initialize with default and save
  localStorage.setItem(LOCAL_STORAGE_GAMES_KEY, JSON.stringify(defaultGames))
  return defaultGames
}

function saveGames(games) {
  localStorage.setItem(LOCAL_STORAGE_GAMES_KEY, JSON.stringify(games))
  // Manually dispatch storage event for same-origin tabs/windows
  window.dispatchEvent(new Event("storage"))
}

function getUsers() {
  try {
    const storedUsers = localStorage.getItem(LOCAL_STORAGE_USERS_KEY)
    if (storedUsers) {
      return JSON.parse(storedUsers)
    }
  } catch (e) {
    console.error("Error parsing users from localStorage:", e)
  }
  return []
}

function saveUsers(users) {
  localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(users))
}

function getCurrentUser() {
  try {
    const user = sessionStorage.getItem(SESSION_STORAGE_CURRENT_USER_KEY)
    return user ? JSON.parse(user) : null
  } catch (e) {
    console.error("Error parsing current user from sessionStorage:", e)
    return null
  }
}

function setCurrentUser(user) {
  if (user) {
    sessionStorage.setItem(SESSION_STORAGE_CURRENT_USER_KEY, JSON.stringify(user))
  } else {
    sessionStorage.removeItem(SESSION_STORAGE_CURRENT_USER_KEY)
  }
  updateUserAuthDisplay() // Update UI immediately
}

function getCategories() {
  try {
    const storedCategories = localStorage.getItem(LOCAL_STORAGE_CATEGORIES_KEY)
    if (storedCategories) {
      return JSON.parse(storedCategories)
    }
  } catch (e) {
    console.error("Error parsing categories from localStorage:", e)
  }
  // Si pas de catégories ou erreur, initialiser avec les catégories par défaut
  localStorage.setItem(LOCAL_STORAGE_CATEGORIES_KEY, JSON.stringify(categories))
  return categories
}

function saveCategories(categoriesToSave) {
  localStorage.setItem(LOCAL_STORAGE_CATEGORIES_KEY, JSON.stringify(categoriesToSave))
  window.dispatchEvent(new Event("storage"))
}

function getContactMessages() {
  try {
    const storedMessages = localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY)
    if (storedMessages) {
      return JSON.parse(storedMessages)
    }
  } catch (e) {
    console.error("Error parsing messages from localStorage:", e)
  }
  return []
}

function saveContactMessages(messages) {
  localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(messages))
}

// --- Global State ---
let allGames = getGames()
let currentUser = getCurrentUser()
let currentFilteredCategory = null
let currentLightboxImages = []
let currentLightboxIndex = 0

// --- DOM Elements ---
const sections = document.querySelectorAll(".section")
const userAuthDisplay = document.getElementById("user-auth-display")
const gamesGrid = document.getElementById("games-grid")
const categoryButtonsContainer = document.getElementById("category-buttons")
const categoriesGridPage = document.getElementById("categories-grid")
const gameDetailOverlay = document.getElementById("game-detail-overlay")
const gameDetailContent = document.getElementById("game-detail-content")
const contactForm = document.getElementById("contact-form")
const contactStatus = document.getElementById("contact-status")
const authForm = document.getElementById("auth-form")
const authTitle = document.getElementById("auth-title")
const authDescription = document.getElementById("auth-description")
const authSubmitButton = document.getElementById("auth-submit-button")
const toggleAuthModeButton = document.getElementById("toggle-auth-mode")
const usernameGroup = document.getElementById("username-group")
const authMessage = document.getElementById("auth-message")
const profileWelcomeMessage = document.getElementById("profile-welcome-message")
const profileUsername = document.getElementById("profile-username")
const profileEmail = document.getElementById("profile-email")
const profileLogoutButton = document.getElementById("profile-logout-button")
const profileTabs = document.querySelectorAll(".tab-button")
const tabContentInfo = document.getElementById("tab-content-info")
const tabContentGames = document.getElementById("tab-content-games")
const downloadedGamesGrid = document.getElementById("downloaded-games-grid")
const noDownloadedGamesMessage = document.getElementById("no-downloaded-games")
const lightboxOverlay = document.getElementById("lightbox-overlay")
const lightboxImage = document.getElementById("lightbox-image")

// --- Core Functions ---

function showSection(id) {
  sections.forEach((section) => {
    section.classList.add("hidden")
    section.classList.remove("active")
  })
  const targetSection = document.getElementById(id)
  if (targetSection) {
    targetSection.classList.remove("hidden")
    targetSection.classList.add("active")
    window.scrollTo({ top: 0, behavior: "smooth" }) // Scroll to top
  }

  // Specific logic for sections
  if (id === "games-section") {
    renderGames(allGames, currentFilteredCategory)
    renderCategoryFilterButtons()
  } else if (id === "categories-section") {
    renderCategoriesPage()
  } else if (id === "profile-section") {
    updateProfilePage()
  }
  updateUserAuthDisplay() // Always update auth display on section change
}

function updateUserAuthDisplay() {
  if (currentUser) {
    userAuthDisplay.innerHTML = `
            <a href="#profile" onclick="showSection('profile-section')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                ${currentUser.username}
            </a>
            <a href="#" id="header-logout-button">Déconnexion</a>
        `
    document.getElementById("header-logout-button").addEventListener("click", handleLogout)
  } else {
    userAuthDisplay.innerHTML = `
            <a href="#login" onclick="showSection('login-section')">Se connecter</a>
        `
  }
}

// --- Games Section ---
function renderGames(gamesToRender, selectedCategory = null) {
  gamesGrid.innerHTML = ""
  const gamesToDisplay =
    selectedCategory && selectedCategory !== "Tout"
      ? gamesToRender.filter((game) => game.category === selectedCategory)
      : gamesToRender

  if (gamesToDisplay.length === 0) {
    gamesGrid.innerHTML = '<div class="no-games-message"><p>Aucun jeu trouvé pour cette catégorie.</p></div>'
    return
  }

  gamesToDisplay.forEach((game) => {
    const gameCard = document.createElement("div")
    gameCard.className = "game-card"
    gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.title}">
            <div class="card-content">
                <h3 class="card-title">${game.title}</h3>
                <p class="card-description">${game.description}</p>
            </div>
            <div class="card-footer">
                <button class="button primary full-width download-button" data-game-id="${game.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-download"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    <span>Télécharger</span>
                </button>
            </div>
        `
    gameCard.addEventListener("click", () => openGameDetail(game.id))
    gamesGrid.appendChild(gameCard)
  })
  updateDownloadButtons()
}

function renderCategoryFilterButtons() {
  categoryButtonsContainer.innerHTML = ""

  const allButton = document.createElement("button")
  allButton.className = `button ${currentFilteredCategory === null ? "primary" : "outline"}`
  allButton.textContent = "Tout voir"
  allButton.addEventListener("click", () => {
    currentFilteredCategory = null
    renderGames(allGames, currentFilteredCategory)
    renderCategoryFilterButtons() // Re-render to update active state
  })
  categoryButtonsContainer.appendChild(allButton)

  categories.forEach((category) => {
    const button = document.createElement("button")
    button.className = `button ${currentFilteredCategory === category.name ? "primary" : "outline"}`
    button.innerHTML = `${category.icon} ${category.name}`
    button.addEventListener("click", () => {
      currentFilteredCategory = category.name
      renderGames(allGames, currentFilteredCategory)
      renderCategoryFilterButtons() // Re-render to update active state
    })
    categoryButtonsContainer.appendChild(button)
  })
}

function updateDownloadButtons() {
  const downloadButtons = document.querySelectorAll(".download-button")
  downloadButtons.forEach((button) => {
    const gameId = Number.parseInt(button.dataset.gameId)
    const span = button.querySelector("span")

    if (currentUser) {
      const downloadedGames = JSON.parse(localStorage.getItem(`downloaded_games_${currentUser.username}`) || "[]")
      if (downloadedGames.includes(gameId)) {
        button.disabled = true
        span.textContent = "Téléchargé"
        button.classList.remove("primary")
        button.classList.add("secondary")
      } else {
        button.disabled = false
        span.textContent = "Télécharger"
        button.classList.remove("secondary")
        button.classList.add("primary")
        button.onclick = (e) => handleDownload(e, gameId)
      }
    } else {
      button.disabled = true
      span.textContent = "Connectez-vous pour télécharger"
      button.classList.remove("primary")
      button.classList.add("secondary")
    }
  })
}

function handleDownload(event, gameId) {
  event.stopPropagation() // Prevent game card click
  if (!currentUser) return

  const downloadedGames = JSON.parse(localStorage.getItem(`downloaded_games_${currentUser.username}`) || "[]")
  if (!downloadedGames.includes(gameId)) {
    downloadedGames.push(gameId)
    localStorage.setItem(`downloaded_games_${currentUser.username}`, JSON.stringify(downloadedGames))
    updateDownloadButtons() // Update all download buttons
    // If on profile page, re-render downloaded games
    if (document.getElementById("profile-section").classList.contains("active")) {
      updateProfilePage()
    }
  }
}

// --- Game Detail Overlay ---
function openGameDetail(gameId) {
  const game = allGames.find((g) => g.id === gameId)
  if (!game) return

  gameDetailContent.innerHTML = `
        <div class="game-detail-header">
            <img src="${game.image}" alt="${game.title}" class="main-image">
            <div class="detail-content">
                <h1 class="detail-title">${game.title}</h1>
                <p class="detail-description">${game.description}</p>
                <span class="detail-category">${game.category}</span>
                <button class="button primary full-width download-button" data-game-id="${game.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-download"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    <span>Télécharger</span>
                </button>
                <div class="detail-info-card">
                    <h3>À propos de ${game.title}</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <ul>
                        <li><strong>Développeur:</strong> Studio XYZ</li>
                        <li><strong>Date de sortie:</strong> 2023-10-26</li>
                        <li><strong>Plateforme:</strong> PC</li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="screenshots-grid">
            ${game.screenshots
              .map(
                (screenshot, index) => `
                <div class="screenshot-item" onclick="openLightbox('${screenshot}', ${JSON.stringify(game.screenshots)}, ${index})">
                    <img src="${screenshot}" alt="${game.title} Screenshot ${index + 1}">
                </div>
            `,
              )
              .join("")}
        </div>
    `
  gameDetailOverlay.classList.remove("hidden")
  updateDownloadButtons() // Update download button in detail view
}

function closeGameDetail() {
  gameDetailOverlay.classList.add("hidden")
}

// --- Lightbox Functions ---
function openLightbox(initialImageUrl, allImages, initialIndex) {
  currentLightboxImages = allImages
  currentLightboxIndex = initialIndex
  lightboxImage.src = initialImageUrl
  lightboxOverlay.classList.remove("hidden")
}

function closeLightbox() {
  lightboxOverlay.classList.add("hidden")
  currentLightboxImages = []
  currentLightboxIndex = 0
}

function nextImage() {
  currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length
  lightboxImage.src = currentLightboxImages[currentLightboxIndex]
}

function prevImage() {
  currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length
  lightboxImage.src = currentLightboxImages[currentLightboxIndex]
}

// --- Categories Page ---
function renderCategoriesPage() {
  categoriesGridPage.innerHTML = ""
  categories.forEach((category) => {
    const button = document.createElement("button")
    button.className = "button outline"
    button.innerHTML = `<span>${category.icon}</span><span>${category.name}</span>`
    button.addEventListener("click", () => {
      currentFilteredCategory = category.name
      showSection("games-section") // Navigate to games section
    })
    categoriesGridPage.appendChild(button)
  })
}

// --- Contact Form ---
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const name = document.getElementById("contact-name").value
    const email = document.getElementById("contact-email").value
    const subject = document.getElementById("contact-subject").value
    const message = document.getElementById("contact-message").value

    if (!name || !email || !subject || !message) {
      contactStatus.textContent = "Veuillez remplir tous les champs."
      contactStatus.className = "form-status error"
      return
    }

    // Sauvegarder le message
    const messages = getContactMessages()
    const newMessage = {
      id: Date.now(),
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    }
    messages.push(newMessage)
    saveContactMessages(messages)

    console.log({ name, email, subject, message })
    contactStatus.textContent = "Votre message a été envoyé avec succès ! Nous vous répondrons bientôt."
    contactStatus.className = "form-status success"
    contactForm.reset()
  })
}

// --- Login/Signup ---
let isSignUpMode = false

function updateAuthFormUI() {
  if (isSignUpMode) {
    authTitle.textContent = "Inscrivez-vous"
    authDescription.textContent = "Entrez vos informations ci-dessous pour créer un compte."
    authSubmitButton.textContent = "S'inscrire"
    toggleAuthModeButton.textContent = "J'ai déjà un compte"
    usernameGroup.classList.remove("hidden")
  } else {
    authTitle.textContent = "Connectez-vous"
    authDescription.textContent = "Entrez vos informations ci-dessous pour accéder à votre compte."
    authSubmitButton.textContent = "Se connecter"
    toggleAuthModeButton.textContent = "Créer un compte"
    usernameGroup.classList.add("hidden")
  }
  authMessage.textContent = "" // Clear message on mode change
  authForm.reset()
}

if (toggleAuthModeButton) {
  toggleAuthModeButton.addEventListener("click", () => {
    isSignUpMode = !isSignUpMode
    updateAuthFormUI()
  })
}

if (authForm) {
  authForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = document.getElementById("auth-email").value
    const password = document.getElementById("auth-password").value
    const username = document.getElementById("auth-username").value
    const users = getUsers()

    if (isSignUpMode) {
      // Signup logic
      if (!username || !email || !password) {
        authMessage.textContent = "Veuillez remplir tous les champs pour l'inscription."
        authMessage.className = "form-status error"
        return
      }
      if (users.some((user) => user.email === email)) {
        authMessage.textContent = "Cet email est déjà enregistré."
        authMessage.className = "form-status error"
        return
      }
      users.push({ username, email, password }) // In a real app, hash password!
      saveUsers(users)
      authMessage.textContent = "Inscription réussie ! Vous pouvez maintenant vous connecter."
      authMessage.className = "form-status success"
      isSignUpMode = false // Switch to login after signup
      updateAuthFormUI()
    } else {
      // Login logic
      const user = users.find((u) => u.email === email && u.password === password)
      if (user) {
        setCurrentUser(user)
        authMessage.textContent = "Connexion réussie !"
        authMessage.className = "form-status success"
        showSection("home-section") // Redirect to home
      } else {
        authMessage.textContent = "Email ou mot de passe incorrect."
        authMessage.className = "form-status error"
      }
    }
  })
}

// --- Profile Page ---
function updateProfilePage() {
  if (!currentUser) {
    showSection("login-section") // Redirect if not logged in
    return
  }

  profileWelcomeMessage.textContent = `Bienvenue, ${currentUser.username}!`
  profileUsername.textContent = currentUser.username
  profileEmail.textContent = currentUser.email

  // Render downloaded games
  const downloadedGameIds = JSON.parse(localStorage.getItem(`downloaded_games_${currentUser.username}`) || "[]")
  const gamesData = allGames.filter((game) => downloadedGameIds.includes(game.id))

  downloadedGamesGrid.innerHTML = ""
  if (gamesData.length > 0) {
    noDownloadedGamesMessage.classList.add("hidden")
    gamesData.forEach((game) => {
      const gameCard = document.createElement("div")
      gameCard.className = "game-card" // Re-use game-card styling
      gameCard.innerHTML = `
                <img src="${game.image}" alt="${game.title}">
                <div class="card-content">
                    <h3 class="card-title">${game.title}</h3>
                    <p class="card-description">${game.description.substring(0, 70)}...</p>
                </div>
            `
      gameCard.addEventListener("click", () => openGameDetail(game.id)) // Make downloaded games clickable
      downloadedGamesGrid.appendChild(gameCard)
    })
  } else {
    noDownloadedGamesMessage.classList.remove("hidden")
  }

  // Set default tab to info
  showProfileTab("info")
}

function handleLogout() {
  setCurrentUser(null)
  localStorage.removeItem(`downloaded_games_${currentUser.username}`) // Clear downloaded games for this user
  showSection("login-section") // Redirect to login
}

if (profileLogoutButton) {
  profileLogoutButton.addEventListener("click", handleLogout)
}

profileTabs.forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.tab
    showProfileTab(tab)
  })
})

function showProfileTab(tabName) {
  profileTabs.forEach((button) => {
    if (button.dataset.tab === tabName) {
      button.classList.add("active")
    } else {
      button.classList.remove("active")
    }
  })

  tabContentInfo.classList.add("hidden")
  tabContentGames.classList.add("hidden")

  if (tabName === "info") {
    tabContentInfo.classList.remove("hidden")
  } else if (tabName === "games") {
    tabContentGames.classList.remove("hidden")
  }
}

function updateCategoriesInUI() {
  categories = getCategories()
  // Re-render category buttons if on games section
  if (document.getElementById("games-section").classList.contains("active")) {
    renderCategoryFilterButtons()
  }
  // Re-render categories page if active
  if (document.getElementById("categories-section").classList.contains("active")) {
    renderCategoriesPage()
  }
}

// --- Initial Load & Event Listeners ---
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  document.getElementById("current-year").textContent = new Date().getFullYear()

  // Handle initial section display based on hash or default to home
  const initialHash = window.location.hash.substring(1) // Remove '#'
  if (initialHash && document.getElementById(`${initialHash}-section`)) {
    showSection(`${initialHash}-section`)
  } else {
    showSection("home-section")
  }

  // Listen for hash changes (browser back/forward)
  window.addEventListener("hashchange", () => {
    const newHash = window.location.hash.substring(1)
    if (newHash && document.getElementById(`${newHash}-section`)) {
      showSection(`${newHash}-section`)
    } else {
      showSection("home-section")
    }
  })

  // Listen for localStorage changes (e.g., admin dashboard in another tab)
  window.addEventListener("storage", (event) => {
    if (event.key === LOCAL_STORAGE_GAMES_KEY) {
      allGames = getGames() // Reload games
      // Re-render current section if it displays games
      const activeSection = document.querySelector(".section.active")
      if (activeSection) {
        if (activeSection.id === "games-section") {
          renderGames(allGames, currentFilteredCategory)
        } else if (activeSection.id === "profile-section") {
          updateProfilePage()
        } else if (activeSection.id === "game-detail-overlay" && !gameDetailOverlay.classList.contains("hidden")) {
          // If game detail is open, re-render it to reflect changes
          const gameId = Number.parseInt(gameDetailContent.querySelector(".download-button").dataset.gameId)
          openGameDetail(gameId)
        }
      }
    }
    if (event.key === LOCAL_STORAGE_CATEGORIES_KEY) {
      updateCategoriesInUI()
    }
    if (event.key === SESSION_STORAGE_CURRENT_USER_KEY || event.key === LOCAL_STORAGE_USERS_KEY) {
      currentUser = getCurrentUser()
      updateUserAuthDisplay()
      if (document.getElementById("profile-section").classList.contains("active")) {
        updateProfilePage()
      }
    }
  })

  updateUserAuthDisplay() // Initial update of login/logout button
  updateAuthFormUI() // Initial setup for login/signup form
})
