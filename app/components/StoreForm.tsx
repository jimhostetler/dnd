'use client'

import { useState } from 'react'
import type { StoreFormData } from '../page'

interface StoreFormProps {
  onGenerate: (data: StoreFormData) => void
  isGenerating: boolean
}

export default function StoreForm({ onGenerate, isGenerating }: StoreFormProps) {
  const [formData, setFormData] = useState<StoreFormData>({
    storeName: '',
    storeType: 'general',
    location: 'city',
    priceRange: 'moderate',
    shopkeeperRace: 'human',
    shopkeeperPersonality: 'friendly',
    numberOfItems: 10,
    additionalDetails: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onGenerate(formData)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'numberOfItems' ? parseInt(value) : value,
    }))
  }

  return (
    <div className="parchment-bg fantasy-border rounded-lg p-6">
      <h2 className="text-2xl font-bold text-medieval mb-6">Store Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="storeName" className="fantasy-label">
            Store Name (optional)
          </label>
          <input
            type="text"
            id="storeName"
            name="storeName"
            value={formData.storeName}
            onChange={handleChange}
            placeholder="Leave blank to auto-generate"
            className="fantasy-input"
          />
        </div>

        <div>
          <label htmlFor="storeType" className="fantasy-label">
            Store Type
          </label>
          <select
            id="storeType"
            name="storeType"
            value={formData.storeType}
            onChange={handleChange}
            className="fantasy-input"
          >
            <option value="general">General Store</option>
            <option value="weapons">Weapons & Armor</option>
            <option value="magic">Magic Items</option>
            <option value="potions">Potions & Alchemy</option>
            <option value="books">Books & Scrolls</option>
            <option value="adventuring">Adventuring Gear</option>
            <option value="exotic">Exotic Goods</option>
            <option value="tavern">Tavern & Inn</option>
          </select>
        </div>

        <div>
          <label htmlFor="location" className="fantasy-label">
            Location
          </label>
          <select
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="fantasy-input"
          >
            <option value="city">Large City</option>
            <option value="town">Small Town</option>
            <option value="village">Rural Village</option>
            <option value="underground">Underground/Underdark</option>
            <option value="desert">Desert Settlement</option>
            <option value="coastal">Coastal Port</option>
            <option value="mountain">Mountain Outpost</option>
            <option value="forest">Forest Settlement</option>
          </select>
        </div>

        <div>
          <label htmlFor="priceRange" className="fantasy-label">
            Price Range
          </label>
          <select
            id="priceRange"
            name="priceRange"
            value={formData.priceRange}
            onChange={handleChange}
            className="fantasy-input"
          >
            <option value="budget">Budget (Copper/Silver)</option>
            <option value="moderate">Moderate (Silver/Gold)</option>
            <option value="expensive">Expensive (Gold/Platinum)</option>
            <option value="luxury">Luxury (Platinum+)</option>
          </select>
        </div>

        <div>
          <label htmlFor="shopkeeperRace" className="fantasy-label">
            Shopkeeper Race
          </label>
          <select
            id="shopkeeperRace"
            name="shopkeeperRace"
            value={formData.shopkeeperRace}
            onChange={handleChange}
            className="fantasy-input"
          >
            <option value="human">Human</option>
            <option value="elf">Elf</option>
            <option value="dwarf">Dwarf</option>
            <option value="halfling">Halfling</option>
            <option value="gnome">Gnome</option>
            <option value="half-elf">Half-Elf</option>
            <option value="half-orc">Half-Orc</option>
            <option value="tiefling">Tiefling</option>
            <option value="dragonborn">Dragonborn</option>
            <option value="goblin">Goblin</option>
            <option value="kobold">Kobold</option>
            <option value="tabaxi">Tabaxi</option>
            <option value="other">Random/Exotic</option>
          </select>
        </div>

        <div>
          <label htmlFor="shopkeeperPersonality" className="fantasy-label">
            Shopkeeper Personality
          </label>
          <select
            id="shopkeeperPersonality"
            name="shopkeeperPersonality"
            value={formData.shopkeeperPersonality}
            onChange={handleChange}
            className="fantasy-input"
          >
            <option value="friendly">Friendly & Helpful</option>
            <option value="grumpy">Grumpy & Irritable</option>
            <option value="mysterious">Mysterious & Secretive</option>
            <option value="eccentric">Eccentric & Quirky</option>
            <option value="greedy">Greedy & Shrewd</option>
            <option value="wise">Wise & Mentorly</option>
            <option value="nervous">Nervous & Paranoid</option>
            <option value="jovial">Jovial & Boisterous</option>
          </select>
        </div>

        <div>
          <label htmlFor="numberOfItems" className="fantasy-label">
            Number of Items: {formData.numberOfItems}
          </label>
          <input
            type="range"
            id="numberOfItems"
            name="numberOfItems"
            min="5"
            max="20"
            value={formData.numberOfItems}
            onChange={handleChange}
            className="w-full"
          />
        </div>

        <div>
          <label htmlFor="additionalDetails" className="fantasy-label">
            Additional Details (optional)
          </label>
          <textarea
            id="additionalDetails"
            name="additionalDetails"
            value={formData.additionalDetails}
            onChange={handleChange}
            placeholder="Any specific themes, items, or characteristics..."
            rows={3}
            className="fantasy-input resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isGenerating}
          className="fantasy-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? '🔮 Generating Store...' : '✨ Generate Store'}
        </button>
      </form>
    </div>
  )
}
