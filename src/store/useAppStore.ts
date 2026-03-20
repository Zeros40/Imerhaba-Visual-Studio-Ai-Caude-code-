import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { BrandKit, Generation, Project } from '@/types'

interface AppState {
  // Brand Kit
  brandKit: BrandKit | null
  setBrandKit: (kit: BrandKit | null) => void

  // Recent generations
  recentGenerations: Generation[]
  addGeneration: (gen: Generation) => void
  updateGeneration: (id: string, updates: Partial<Generation>) => void

  // Projects
  projects: Project[]
  setProjects: (projects: Project[]) => void
  addProject: (project: Project) => void

  // UI state
  sidebarCollapsed: boolean
  toggleSidebar: () => void

  // Toast notifications
  toasts: Toast[]
  addToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
}

let toastCounter = 0

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      brandKit: null,
      setBrandKit: (kit) => set({ brandKit: kit }),

      recentGenerations: [],
      addGeneration: (gen) =>
        set((state) => ({
          recentGenerations: [gen, ...state.recentGenerations].slice(0, 20),
        })),
      updateGeneration: (id, updates) =>
        set((state) => ({
          recentGenerations: state.recentGenerations.map((g) =>
            g.id === id ? { ...g, ...updates } : g
          ),
        })),

      projects: [],
      setProjects: (projects) => set({ projects }),
      addProject: (project) =>
        set((state) => ({ projects: [project, ...state.projects] })),

      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      toasts: [],
      addToast: (toast) => {
        const id = `toast_${++toastCounter}`
        set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }))
        setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
        }, 4000)
      },
      removeToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: 'visualforge-storage',
      partialize: (state) => ({
        brandKit: state.brandKit,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
)
