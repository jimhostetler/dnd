'use client'

import { useState } from 'react'
import StoreForm from './components/StoreForm'
import StoreDisplay from './components/StoreDisplay'

export interface StoreFormData {
  storeName: string
  storeType: string
  location: string
  priceRange: string
  shopkeeperRace: string
  shopkeeperPersonality: string
  numberOfItems: number
  additionalDetails: string
}

export interface GeneratedStore {
  storeName: string
  description: string
  shopkeeper: {
    name: string
    race: string
    personality: string
    imageUrl: string
    midjourneyPrompt?: string
  }
  items: Array<{
    name: string
    type: string
    rarity: string
    price: string
    description: string
  }>
}

export default function Home() {
  const [generatedStore, setGeneratedStore] = useState<GeneratedStore | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async (formData: StoreFormData) => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-store', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate store')
      }

      const data = await response.json()
      setGeneratedStore(data)
    } catch (error) {
      console.error('Error generating store:', error)
      alert('Failed to generate store. Please check your API key configuration.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-medieval mb-4">
          ⚔️ D&D Store Generator ⚔️
        </h1>
        <p className="text-xl text-medieval-dark">
          Create unique fantasy shops for your campaign
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <StoreForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        </div>
        <div>
          {generatedStore && <StoreDisplay store={generatedStore} />}
        </div>
      </div>
    </main>
  )
}
