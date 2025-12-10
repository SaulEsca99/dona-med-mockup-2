"use client"

import type React from "react"
import { useContext, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RoleContext } from "./role-context"

interface DonateModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DonateModal({ open, onOpenChange }: DonateModalProps) {
  const { addMedication } = useContext(RoleContext)

  const [formData, setFormData] = useState({
    name: "",
    activeSubstance: "",
    dosage: "",
    brand: "",
    quantity: "",
    expiryDate: "",
    photo: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, photo: reader.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = () => {
    if (
      formData.name &&
      formData.activeSubstance &&
      formData.dosage &&
      formData.brand &&
      formData.quantity &&
      formData.expiryDate
    ) {
      addMedication({
        name: formData.name,
        dosage: formData.dosage,
        brand: formData.brand,
        quantity: formData.quantity,
        expiryDate: formData.expiryDate,
        status: "open",
        pills: true,
        activeSubstance: formData.activeSubstance,
        photo: formData.photo,
      })

      setFormData({
        name: "",
        activeSubstance: "",
        dosage: "",
        brand: "",
        quantity: "",
        expiryDate: "",
        photo: "",
      })
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-foreground">Donar Medicamento</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div>
            <Label htmlFor="activeSubstance" className="text-foreground">
              Sustancia Activa
            </Label>
            <Input
              id="activeSubstance"
              name="activeSubstance"
              value={formData.activeSubstance}
              onChange={handleChange}
              placeholder="Por ej., Amoxicilina"
              className="bg-input text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="name" className="text-foreground">
              Nombre del Medicamento
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Por ej., Amoxicilina 500"
              className="bg-input text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="dosage" className="text-foreground">
              Gramaje
            </Label>
            <Input
              id="dosage"
              name="dosage"
              value={formData.dosage}
              onChange={handleChange}
              placeholder="Por ej., 500mg"
              className="bg-input text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="brand" className="text-foreground">
              Marca o Laboratorio
            </Label>
            <Input
              id="brand"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="Por ej., Farmacias del Ahorro"
              className="bg-input text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="quantity" className="text-foreground">
              Cantidad Disponible
            </Label>
            <Input
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Por ej., 20 comprimidos"
              className="bg-input text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="expiryDate" className="text-foreground">
              Fecha de Caducidad
            </Label>
            <Input
              id="expiryDate"
              name="expiryDate"
              type="date"
              value={formData.expiryDate}
              onChange={handleChange}
              className="bg-input text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="photo" className="text-foreground">
              Foto del Medicamento
            </Label>
            <Input
              id="photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="bg-input text-foreground"
            />
            {formData.photo && (
              <div className="mt-2">
                <img
                  src={formData.photo || "/placeholder.svg"}
                  alt="Vista previa"
                  className="h-32 w-32 rounded-lg object-cover border border-accent"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={
              !formData.name ||
              !formData.activeSubstance ||
              !formData.dosage ||
              !formData.brand ||
              !formData.quantity ||
              !formData.expiryDate
            }
          >
            Publicar Donación
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
