"use client"

import { useState } from "react"
import { Layout } from "@/components/layout"
import { Feed } from "@/components/feed"
import { RoleContext, type Medication } from "@/components/role-context"

export default function Home() {
  const [userRole, setUserRole] = useState<"donor" | "receiver">("donor")
  const [medications, setMedications] = useState<Medication[]>([
    {
      id: "1",
      name: "Amoxicilina",
      dosage: "500mg",
      brand: "Farmacias del Ahorro",
      quantity: "20 comprimidos",
      expiryDate: "Dic 2026",
      donorName: "Dr. Elena Martínez",
      donorAvatar: "EM",
      timeAgo: "hace 2 horas",
      status: "open",
      pills: true,
    },
    {
      id: "2",
      name: "Ibuprofeno",
      dosage: "400mg",
      brand: "Advil",
      quantity: "30 comprimidos",
      expiryDate: "May 2025",
      donorName: "Carlos González",
      donorAvatar: "CG",
      timeAgo: "hace 4 horas",
      status: "open",
      pills: true,
    },
    {
      id: "3",
      name: "Metformina",
      dosage: "850mg",
      brand: "Predial",
      quantity: "60 comprimidos",
      expiryDate: "Ene 2027",
      donorName: "Ana Rodríguez",
      donorAvatar: "AR",
      timeAgo: "hace 6 horas",
      status: "has-requests",
      requestCount: 2,
      pills: true,
    },
  ])

  const addMedication = (medicationData: Omit<Medication, "id" | "donorName" | "donorAvatar" | "timeAgo">) => {
    const newMedication: Medication = {
      ...medicationData,
      id: Date.now().toString(),
      donorName: "Mi Nombre",
      donorAvatar: "MN",
      timeAgo: "ahora",
    }
    setMedications((prev) => [newMedication, ...prev])
  }

  return (
    <RoleContext.Provider value={{ userRole, setUserRole, medications, addMedication }}>
      <Layout currentPage="home">
        <Feed userRole={userRole} />
      </Layout>
    </RoleContext.Provider>
  )
}
