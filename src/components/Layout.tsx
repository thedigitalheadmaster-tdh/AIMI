import { Outlet } from 'react-router-dom'
import { Command } from 'lucide-react'
import { CommandPalette } from './CommandPalette'

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <CommandPalette />
      <header className="fixed top-0 left-0 right-0 h-12 border-b border-border bg-card/50 backdrop-blur flex items-center px-4 justify-between z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold">A</span>
          </div>
          <span className="font-mono font-semibold">AIMI</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Command className="w-3 h-3" />
          <span>K</span>
        </div>
      </header>
      <main className="pt-12">
        <Outlet />
      </main>
    </div>
  )
}