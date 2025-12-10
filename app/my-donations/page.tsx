"use client"

import { useState, useContext } from "react"
import { Layout } from "@/components/layout"
import { RoleContext } from "@/components/role-context"
import { Pill, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const mockMedications = [
  {
    id: "1",
    donorName: "Mi Nombre",
    activeSubstance: "Paracetamol",
    name: "Paracetamol 500mg",
    dosage: "500mg",
    quantity: 10,
    brand: "Genérico",
    expiryDate: "2026-05",
    status: "open",
    requestCount: 0,
    photo: "/placeholder.svg",
  },
  {
    id: "2",
    donorName: "Mi Nombre",
    activeSubstance: "Ibuprofeno",
    name: "Ibuprofeno 400mg",
    dosage: "400mg",
    quantity: 20,
    brand: "Advil",
    expiryDate: "2025-11",
    status: "has-requests",
    requestCount: 3,
    photo: "/placeholder.svg",
  },
  {
    id: "3",
    donorName: "Otro Donador",
    activeSubstance: "Amoxicilina",
    name: "Amoxicilina 500mg",
    dosage: "500mg",
    quantity: 15,
    brand: "Pfizer",
    expiryDate: "2025-08",
    status: "open",
    requestCount: 0,
    photo: "/placeholder.svg",
  },
]


export default function MyDonationsPage() {
  const { userRole, medications } = useContext(RoleContext)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const myDonations = mockMedications;

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setDeletingId(null)
    }, 300)
  }

  return (
    <RoleContext.Provider value={{ userRole, setUserRole: () => {}, medications, addMedication: () => {} }}>
      <Layout currentPage="donations">
        <div className="p-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">Mis Donaciones</h1>
            <p className="text-muted-foreground mb-8">Gestiona los medicamentos que has donado</p>

            {myDonations.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No hay donaciones aún</h3>
                <p className="text-muted-foreground">
                  Comienza a donar medicamentos usando el botón "Donar Medicamentos"
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {myDonations.map((donation) => (
                  <div
                    key={donation.id}
                    className={`bg-card border border-border rounded-lg p-6 transition-all ${
                      deletingId === donation.id ? "opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold text-foreground">
                            {donation.activeSubstance || donation.name}
                          </h3>
                          {donation.status === "open" && (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                              Disponible
                            </span>
                          )}
                          {donation.status === "has-requests" && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                              {donation.requestCount} solicitudes
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div>
                            <span className="font-medium text-foreground">Gramaje:</span> {donation.dosage}
                          </div>
                          <div>
                            <span className="font-medium text-foreground">Cantidad:</span> {donation.quantity}
                          </div>
                          <div>
                            <span className="font-medium text-foreground">Marca:</span> {donation.brand}
                          </div>
                          <div>
                            <span className="font-medium text-foreground">Caducidad:</span> {donation.expiryDate}
                          </div>
                        </div>

                        {donation.photo && (
                          <div className="mt-4">
                            <img
                              src={donation.photo || "/placeholder.svg"}
                              alt={donation.activeSubstance || donation.name}
                              className="h-32 w-32 object-cover rounded-lg border border-border"
                            />
                          </div>
                        )}
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(donation.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Layout>
    </RoleContext.Provider>
  )
}
