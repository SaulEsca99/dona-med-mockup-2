"use client"

import { useState } from "react"
import { Pill, Clock, Bold as Bottle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { RequestModal } from "./request-modal"
import { ManageRequestsModal } from "./manage-requests-modal"
import type { Medication } from "./feed"

interface MedicationCardProps {
  medication: Medication
  userRole: "donor" | "receiver"
  onAcceptRequest: () => void
}

export function MedicationCard({ medication, userRole, onAcceptRequest }: MedicationCardProps) {
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [showManageModal, setShowManageModal] = useState(false)

  return (
    <>
      <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
        {/* Card Header */}
        <div className="bg-card border-b border-border p-4 flex items-center gap-3">
          <Avatar className="h-10 w-10 bg-primary">
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              {medication.donorAvatar}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-semibold text-foreground">{medication.donorName}</div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              {medication.timeAgo}
            </div>
          </div>
          {medication.status === "in-progress" && <Badge className="bg-success text-white">En Proceso</Badge>}
        </div>

        {/* Card Body */}
        <div className="p-6 bg-gradient-to-b from-primary/10 to-background min-h-48 flex flex-col items-center justify-center">
          {medication.pills ? (
            <Bottle className="w-16 h-16 text-primary mb-4" />
          ) : (
            <Pill className="w-16 h-16 text-primary mb-4" />
          )}
          <h3 className="text-3xl font-bold text-foreground text-center">{medication.name}</h3>
          <p className="text-lg text-primary font-semibold mt-2">{medication.dosage}</p>
          <p className="text-sm text-muted-foreground mt-1">{medication.brand}</p>
        </div>

        {/* Card Footer */}
        <div className="bg-card border-t border-border p-4 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div>
              <div className="font-semibold text-foreground">{medication.quantity}</div>
              <div className="text-muted-foreground">Cantidad</div>
            </div>
            <div>
              <div className="font-semibold text-foreground">{medication.expiryDate}</div>
              <div className="text-muted-foreground">Vencimiento</div>
            </div>
            <div>
              <div className="font-semibold text-foreground">
                {medication.status === "has-requests" ? medication.requestCount : "0"}
              </div>
              <div className="text-muted-foreground">Solicitudes</div>
            </div>
          </div>

          {userRole === "receiver" && medication.status !== "in-progress" ? (
            <Button
              onClick={() => setShowRequestModal(true)}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Solicitar Donación
            </Button>
          ) : userRole === "donor" ? (
            <Button
              onClick={() => setShowManageModal(true)}
              variant={medication.status === "has-requests" ? "default" : "outline"}
              className="w-full"
            >
              {medication.status === "has-requests"
                ? `Gestionar Solicitudes (${medication.requestCount})`
                : "Sin Solicitudes Aún"}
            </Button>
          ) : (
            <Button disabled className="w-full">
              Donación Aceptada
            </Button>
          )}
        </div>
      </Card>

      <RequestModal open={showRequestModal} onOpenChange={setShowRequestModal} />
      <ManageRequestsModal open={showManageModal} onOpenChange={setShowManageModal} onAcceptRequest={onAcceptRequest} />
    </>
  )
}
