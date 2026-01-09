import React from 'react'
import { MemoryProvider } from './contexts/MemoryContext'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <MemoryProvider>
      <div className="min-h-screen bg-dark-950">
        <Dashboard />
      </div>
    </MemoryProvider>
  )
}

export default App
