"use client"

import { useToast } from "./toast-provider"

export function ToastDisplay() {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-lg px-4 py-3 text-foreground shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-300 ${
            toast.type === "success"
              ? "bg-primary text-primary-foreground"
              : toast.type === "error"
                ? "bg-red-500 text-white"
                : "bg-blue-500 text-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span>{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="ml-4 text-sm hover:opacity-70">
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
