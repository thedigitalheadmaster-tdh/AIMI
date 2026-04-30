import { create } from "zustand"
import type { ReactNode } from "react"

export type ToastType = "info" | "success" | "warning" | "error"

export interface Toast {
  id: string
  title: string
  description?: ReactNode
  type: ToastType
}

interface ToastState {
  toasts: Toast[]
  addToast: (toast: Omit<Toast, "id">) => void
  removeToast: (id: string) => void
  clearToasts: () => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        { ...toast, id: Math.random().toString(36).slice(2) },
      ],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
  clearToasts: () => set({ toasts: [] }),
}))

export function useToast() {
  const { addToast, removeToast } = useToastStore()

  const toast = {
    info: (title: string, description?: ReactNode) =>
      addToast({ title, description, type: "info" }),
    success: (title: string, description?: ReactNode) =>
      addToast({ title, description, type: "success" }),
    warning: (title: string, description?: ReactNode) =>
      addToast({ title, description, type: "warning" }),
    error: (title: string, description?: ReactNode) =>
      addToast({ title, description, type: "error" }),
  }

  return { toast, removeToast }
}