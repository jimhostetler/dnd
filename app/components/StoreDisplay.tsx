'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import type { GeneratedStore } from '../page'

interface StoreDisplayProps {
  store: GeneratedStore
}

export default function StoreDisplay({ store }: StoreDisplayProps) {
  const [uploadedImage, setUploadedImage] = useState<string>('')
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const copyPromptToClipboard = () => {
    if (store.shopkeeper.midjourneyPrompt) {
      navigator.clipboard.writeText(store.shopkeeper.midjourneyPrompt)
      setCopiedPrompt(true)
      setTimeout(() => setCopiedPrompt(false), 2000)
    }
  }

  const displayImage = uploadedImage || store.shopkeeper.imageUrl
  const showPrompt = !displayImage && store.shopkeeper.midjourneyPrompt

  return (
    <div className="space-y-6">
      {/* Store Header */}
      <div className="parchment-bg fantasy-border rounded-lg p-6">
        <h2 className="text-3xl font-bold text-medieval mb-4 text-center">
          {store.storeName}
        </h2>
        <p className="text-medieval-dark leading-relaxed">{store.description}</p>
      </div>

      {/* Shopkeeper */}
      <div className="parchment-bg fantasy-border rounded-lg p-6">
        <h3 className="text-2xl font-bold text-medieval mb-4">Shopkeeper</h3>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/3">
            {displayImage ? (
              <div className="relative w-full aspect-square rounded-lg overflow-hidden border-4 border-medieval">
                <Image
                  src={displayImage}
                  alt={store.shopkeeper.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-full aspect-square rounded-lg bg-medieval-dark flex items-center justify-center text-white text-4xl">
                👤
              </div>
            )}

            {/* Midjourney Prompt & Upload */}
            {showPrompt && (
              <div className="mt-4 space-y-3">
                <div className="bg-parchment-dark border-2 border-medieval rounded-lg p-3">
                  <p className="text-xs font-semibold text-medieval mb-2">
                    Midjourney Prompt:
                  </p>
                  <p className="text-xs text-medieval-dark break-words">
                    {store.shopkeeper.midjourneyPrompt}
                  </p>
                </div>
                <button
                  onClick={copyPromptToClipboard}
                  className="w-full px-4 py-2 bg-medieval text-white text-sm rounded hover:bg-medieval-dark transition-colors"
                >
                  {copiedPrompt ? '✓ Copied!' : '📋 Copy Prompt'}
                </button>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-2 bg-green-700 text-white text-sm rounded hover:bg-green-800 transition-colors"
                  >
                    📤 Upload Image
                  </button>
                </div>
                <p className="text-xs text-center text-medieval-dark">
                  Generate in Midjourney, then upload here
                </p>
              </div>
            )}

            {/* Show upload option even if image exists */}
            {displayImage && (
              <div className="mt-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-2 bg-medieval-dark text-white text-sm rounded hover:bg-medieval transition-colors"
                >
                  🔄 Replace Image
                </button>
              </div>
            )}
          </div>
          <div className="md:w-2/3">
            <h4 className="text-xl font-bold text-medieval mb-2">
              {store.shopkeeper.name}
            </h4>
            <p className="text-medieval-dark mb-2">
              <span className="font-semibold">Race:</span> {store.shopkeeper.race}
            </p>
            <p className="text-medieval-dark">
              <span className="font-semibold">Personality:</span>{' '}
              {store.shopkeeper.personality}
            </p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="parchment-bg fantasy-border rounded-lg p-6">
        <h3 className="text-2xl font-bold text-medieval mb-4">Available Items</h3>
        <div className="space-y-4">
          {store.items.map((item, index) => (
            <div
              key={index}
              className="border-2 border-medieval-dark rounded-lg p-4 bg-parchment-dark"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-lg font-bold text-medieval">{item.name}</h4>
                <span className="text-medieval font-bold ml-4">{item.price}</span>
              </div>
              <div className="flex gap-4 mb-2 text-sm">
                <span className="px-2 py-1 bg-medieval text-white rounded">
                  {item.type}
                </span>
                <span
                  className={`px-2 py-1 rounded font-semibold ${
                    item.rarity === 'Common'
                      ? 'bg-gray-300 text-gray-800'
                      : item.rarity === 'Uncommon'
                      ? 'bg-green-300 text-green-800'
                      : item.rarity === 'Rare'
                      ? 'bg-blue-300 text-blue-800'
                      : item.rarity === 'Very Rare'
                      ? 'bg-purple-300 text-purple-800'
                      : item.rarity === 'Legendary'
                      ? 'bg-orange-300 text-orange-800'
                      : 'bg-yellow-300 text-yellow-800'
                  }`}
                >
                  {item.rarity}
                </span>
              </div>
              <p className="text-medieval-dark text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <button
        onClick={() => {
          const text = `
# ${store.storeName}

${store.description}

## Shopkeeper: ${store.shopkeeper.name}
- Race: ${store.shopkeeper.race}
- Personality: ${store.shopkeeper.personality}

## Items for Sale

${store.items
  .map(
    (item, i) => `
### ${i + 1}. ${item.name} - ${item.price}
**Type:** ${item.type} | **Rarity:** ${item.rarity}
${item.description}
`
  )
  .join('\n')}
          `.trim()

          const blob = new Blob([text], { type: 'text/markdown' })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `${store.storeName.replace(/\s+/g, '-')}.md`
          a.click()
          URL.revokeObjectURL(url)
        }}
        className="fantasy-button w-full"
      >
        📜 Export to Markdown
      </button>
    </div>
  )
}
