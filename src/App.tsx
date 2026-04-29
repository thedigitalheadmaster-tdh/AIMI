import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CommandPalette } from '@/components/CommandPalette'
import { Layout } from '@/components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <div className="flex items-center justify-center h-screen">
              <h1 className="text-2xl font-mono text-muted-foreground">
                AIMI Dashboard - Loading...
              </h1>
            </div>
          } />
        </Route>
      </Routes>
      <CommandPalette />
    </BrowserRouter>
  )
}

export default App