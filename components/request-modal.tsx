"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "./toast-provider"

interface RequestModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RequestModal({ open, onOpenChange }: RequestModalProps) {
  const [reason, setReason] = useState("")
  const { addToast } = useToast()

  const handleSubmit = () => {
    if (reason.trim()) {
      addToast("Solicitud enviada exitosamente", "success")
      setReason("")
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Solicitar Donación de Medicamento</DialogTitle>
          <DialogDescription>Por favor explica tu necesidad médica para este medicamento</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Necesidad Médica / Razón de la Solicitud
            </label>
            <Textarea
              placeholder="Describe tu situación médica y por qué necesitas este medicamento..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="min-h-32 bg-input text-foreground"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={!reason.trim()}
          >
            Enviar Solicitud
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
