"use client"

import type React from "react"
import { useContext, useState } from "react"
import { Pill, Home, Search, Gift, User, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RoleContext } from "./role-context"
import { DonateModal } from "./donate-modal"

interface LayoutProps {
  children: React.ReactNode
  currentPage?: "home" | "donations"
}

export function Layout({ children, currentPage = "home" }: LayoutProps) {
  const { userRole, setUserRole } = useContext(RoleContext)
  const [donateModalOpen, setDonateModalOpen] = useState(false)

  const isHomePage = currentPage === "home"
  const isDonationsPage = currentPage === "donations"

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Pill className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">DonaMed</h1>
          </div>

          {/* Role Toggle */}
          <div className="flex gap-2">
            <Button
              onClick={() => setUserRole("donor")}
              variant={userRole === "donor" ? "default" : "outline"}
              className="flex-1 text-sm"
            >
              Donante
            </Button>
            <Button
              onClick={() => setUserRole("receiver")}
              variant={userRole === "receiver" ? "default" : "outline"}
              className="flex-1 text-sm"
            >
              Receptor
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-4">
          <a href="/">
            <div
              className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-colors ${
                isHomePage ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Inicio</span>
            </div>
          </a>
          <div className="flex items-center gap-3 px-4 py-2 rounded-lg text-foreground hover:bg-muted cursor-pointer">
            <Search className="w-5 h-5" />
            <span className="font-medium">Buscar</span>
          </div>
          <a href="/my-donations">
            <div
              className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-colors ${
                isDonationsPage ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
              }`}
            >
              <Gift className="w-5 h-5" />
              <span className="font-medium">Mis Donaciones</span>
            </div>
          </a>
          <div className="flex items-center gap-3 px-4 py-2 rounded-lg text-foreground hover:bg-muted cursor-pointer">
            <User className="w-5 h-5" />
            <span className="font-medium">Perfil</span>
          </div>
        </nav>

        {/* Donate Button */}
        {userRole === "donor" && (
          <div className="p-6 border-t border-border">
            <Button
              onClick={() => setDonateModalOpen(true)}
              className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
            >
              <Plus className="w-5 h-5" />
              Donar Medicamentos
            </Button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">{children}</main>

      {/* Right Sidebar */}
      <aside className="w-80 border-l border-border bg-card p-6 overflow-auto">
        <h2 className="text-xl font-bold text-foreground mb-4">
          {userRole === "donor" ? "Principales Donantes" : "Solicitudes Urgentes"}
        </h2>
        <div className="space-y-4">
          {userRole === "donor" ? (
            <>
              <div className="bg-secondary p-4 rounded-lg">
                <div className="font-semibold text-foreground">Dr. Elena Martínez</div>
                <div className="text-sm text-muted-foreground">32 donaciones</div>
              </div>
              <div className="bg-secondary p-4 rounded-lg">
                <div className="font-semibold text-foreground">Carlos González</div>
                <div className="text-sm text-muted-foreground">28 donaciones</div>
              </div>
              <div className="bg-secondary p-4 rounded-lg">
                <div className="font-semibold text-foreground">Ana Rodríguez</div>
                <div className="text-sm text-muted-foreground">19 donaciones</div>
              </div>
            </>
          ) : (
            <>
              <div className="bg-accent/10 border border-accent p-4 rounded-lg">
                <div className="font-semibold text-foreground">Insulina Requerida</div>
                <div className="text-sm text-muted-foreground">Alta prioridad</div>
              </div>
              <div className="bg-accent/10 border border-accent p-4 rounded-lg">
                <div className="font-semibold text-foreground">Medicamento Cardíaco</div>
                <div className="text-sm text-muted-foreground">Urgente</div>
              </div>
              <div className="bg-accent/10 border border-accent p-4 rounded-lg">
                <div className="font-semibold text-foreground">Antibiótico</div>
                <div className="text-sm text-muted-foreground">Necesitado pronto</div>
              </div>
            </>
          )}
        </div>
      </aside>

      {/* Donate Modal */}
      <DonateModal open={donateModalOpen} onOpenChange={setDonateModalOpen} />
    </div>
  )
}
