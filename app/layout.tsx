import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header" // Import Header
import { Footer } from "@/components/footer" // Import Footer

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "GameHub",
  description: "Votre Portail Ultime pour les Jeux PC",
  generator: 'GameHub'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} flex flex-col min-h-[100dvh] bg-gray-950 text-gray-50`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
