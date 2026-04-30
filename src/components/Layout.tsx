import { Outlet } from 'react-router-dom'
import { Command } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { CommandPalette } from './CommandPalette'

export function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <CommandPalette />
      <Sidebar className="sidebar-desktop" />
      <header className="fixed top-0 right-0 left-12 h-12 border-b border-border bg-card/50 backdrop-blur flex items-center px-4 justify-between z-40">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold">AIMI</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Command className="w-3 h-3" />
          <span>K</span>
        </div>
      </header>
      <main className="pt-12 pl-0 md:pl-12">
        <Outlet />
      </main>
    </div>
  )
}