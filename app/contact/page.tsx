"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react" // Import new icons

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setStatus(null)

    // Simple validation
    if (!name || !email || !subject || !message) {
      setStatus("Veuillez remplir tous les champs.")
      return
    }

    // Sauvegarder le message dans localStorage
    const existingMessages = JSON.parse(localStorage.getItem("gamehub_contact_messages_html_js") || "[]")
    const newMessage = {
      id: Date.now(),
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    }
    existingMessages.push(newMessage)
    localStorage.setItem("gamehub_contact_messages_html_js", JSON.stringify(existingMessages))

    // Simulate form submission
    console.log({ name, email, subject, message })
    setStatus("Votre message a été envoyé avec succès ! Nous vous répondrons bientôt.")
    setName("")
    setEmail("")
    setSubject("")
    setMessage("")
  }

  return (
    <div className="bg-gray-950 text-gray-50 min-h-[calc(100dvh-14rem)] py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        {/* Hero Section for Contact Page */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12 md:mb-16">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-purple-400 animate-fade-in-up">
            Contactez Notre Équipe
          </h1>
          <p
            className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Que vous ayez des questions, des commentaires ou des suggestions, nous sommes là pour vous aider. N'hésitez
            pas à nous contacter !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information Section */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Card className="bg-gray-900 border-gray-800 text-gray-50 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-400">Informations de Contact</CardTitle>
                <CardDescription className="text-gray-400">
                  Retrouvez-nous ou contactez-nous directement.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-purple-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-gray-300">support@gamehub.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-purple-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Téléphone</h3>
                    <p className="text-gray-300">+33 1 23 45 67 89</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-purple-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Adresse</h3>
                    <p className="text-gray-300">123 Rue du Jeu, 75001 Paris, France</p>
                  </div>
                </div>

                {/* Social Media Section */}
                <div className="pt-4 border-t border-gray-700 mt-6">
                  <h3 className="font-semibold text-lg mb-4 text-purple-400">Suivez-nous sur les réseaux sociaux</h3>
                  <div className="flex gap-4">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-400 transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-7 w-7" />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-400 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="h-7 w-7" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-400 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-7 w-7" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-purple-400 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-7 w-7" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form Section */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <Card className="bg-gray-900 border-gray-800 text-gray-50 shadow-lg">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl text-purple-400">Envoyez-nous un message</CardTitle>
                <CardDescription className="text-gray-400">
                  Utilisez le formulaire ci-dessous pour nous contacter directement.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nom</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Votre nom"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="subject">Sujet</Label>
                    <Input
                      id="subject"
                      type="text"
                      placeholder="Sujet de votre message"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Écrivez votre message ici..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={5}
                      className="bg-gray-800 border-gray-700 text-gray-50 placeholder:text-gray-400 resize-y"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    Envoyer le message
                  </Button>
                  {status && (
                    <p
                      className={`text-sm mt-2 text-center ${
                        status.includes("succès") ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {status}
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
