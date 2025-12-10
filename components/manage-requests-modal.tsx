"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Applicant {
  id: string
  name: string
  avatar: string
  medicalNeed: string
}

interface ManageRequestsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAcceptRequest: () => void
}

export function ManageRequestsModal({ open, onOpenChange, onAcceptRequest }: ManageRequestsModalProps) {
  const applicants: Applicant[] = [
    {
      id: "1",
      name: "Maria López",
      avatar: "ML",
      medicalNeed: "I have a bacterial infection and cannot afford the medication right now.",
    },
    {
      id: "2",
      name: "Juan Pérez",
      avatar: "JP",
      medicalNeed: "My child has strep throat and I am unable to purchase antibiotics.",
    },
  ]

  const handleAccept = (applicantId: string) => {
    alert(`Accepted request from applicant ${applicantId}`)
    onAcceptRequest()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">Gestionar Solicitudes de Donación</DialogTitle>
          <DialogDescription>Revisa a los solicitantes y selecciona quién recibirá tu medicamento</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 max-h-96 overflow-y-auto py-4">
          {applicants.map((applicant) => (
            <div key={applicant.id} className="flex items-start gap-3 p-4 bg-secondary rounded-lg border border-border">
              <Avatar className="h-10 w-10 bg-primary mt-1">
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  {applicant.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="font-semibold text-foreground">{applicant.name}</div>
                <p className="text-sm text-muted-foreground mt-1">{applicant.medicalNeed}</p>
              </div>
              <Button
                onClick={() => handleAccept(applicant.id)}
                className="bg-success text-white hover:bg-success/90 mt-1"
              >
                Aceptar
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
