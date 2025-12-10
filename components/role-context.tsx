"use client"

import { createContext } from "react"

export interface Medication {
  id: string
  name: string
  dosage: string
  brand: string
  quantity: string
  expiryDate: string
  donorName: string
  donorAvatar: string
  timeAgo: string
  status: "open" | "has-requests" | "in-progress"
  requestCount?: number
  pills?: boolean
  activeSubstance?: string
  photo?: string
}

export const RoleContext = createContext<{
  userRole: "donor" | "receiver"
  setUserRole: (role: "donor" | "receiver") => void
  medications: Medication[]
  addMedication: (medication: Omit<Medication, "id" | "donorName" | "donorAvatar" | "timeAgo">) => void
}>({
  userRole: "donor",
  setUserRole: () => {},
  medications: [],
  addMedication: () => {},
})
