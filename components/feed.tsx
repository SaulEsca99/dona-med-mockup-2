"use client"

import { useContext, useState } from "react"
import { MedicationCard } from "./medication-card"
import { RoleContext } from "./role-context"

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
}

interface FeedProps {
  userRole: "donor" | "receiver"
}

export function Feed({ userRole }: FeedProps) {
  const { medications, addMedication } = useContext(RoleContext)

  const [showDonateModal, setShowDonateModal] = useState(false)

  const handleAcceptRequest = (medicationId: string) => {
    // Esta lógica se movería a una acción global si fuera necesaria
  }

  return (
    <div className="flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-2xl space-y-6">
        {medications.map((med) => (
          <MedicationCard
            key={med.id}
            medication={med}
            userRole={userRole}
            onAcceptRequest={() => handleAcceptRequest(med.id)}
          />
        ))}
      </div>
    </div>
  )
}
