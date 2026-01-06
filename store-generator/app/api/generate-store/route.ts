import { NextRequest, NextResponse } from 'next/server'
// import OpenAI from 'openai'

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// })

interface StoreFormData {
  storeName: string
  storeType: string
  location: string
  priceRange: string
  shopkeeperRace: string
  shopkeeperPersonality: string
  numberOfItems: number
  additionalDetails: string
}

export async function POST(request: NextRequest) {
  try {
    const formData: StoreFormData = await request.json()

    // Generate store content using GPT-4
    const storeContent = await generateStoreContent(formData)

    // Generate Midjourney prompt for manual image generation
    const midjourneyPrompt = generateMidjourneyPrompt(
      storeContent.shopkeeper,
      formData.storeType,
      formData.location
    )

    return NextResponse.json({
      ...storeContent,
      shopkeeper: {
        ...storeContent.shopkeeper,
        imageUrl: '',
        midjourneyPrompt: midjourneyPrompt,
      },
    })
  } catch (error) {
    console.error('Error generating store:', error)
    return NextResponse.json(
      { error: 'Failed to generate store' },
      { status: 500 }
    )
  }
}

async function generateStoreContent(formData: StoreFormData) {
  // Mock data - OpenAI integration commented out
  // To re-enable, uncomment the OpenAI import and client above, and replace this function

  const mockItems = []
  for (let i = 0; i < formData.numberOfItems; i++) {
    mockItems.push({
      name: `Sample Item ${i + 1}`,
      type: formData.storeType,
      rarity: ['Common', 'Uncommon', 'Rare'][i % 3],
      price: `${(i + 1) * 10} gp`,
      description: `A fine ${formData.storeType.toLowerCase()} item from ${formData.location}.`
    })
  }

  return {
    storeName: formData.storeName || `The ${formData.shopkeeperRace}'s ${formData.storeType}`,
    description: `A ${formData.priceRange.toLowerCase()} ${formData.storeType.toLowerCase()} shop located in ${formData.location}. The store has a cozy atmosphere and is filled with various wares. ${formData.additionalDetails || ''}`,
    shopkeeper: {
      name: `${formData.shopkeeperRace} Shopkeeper`,
      race: formData.shopkeeperRace,
      personality: `A ${formData.shopkeeperPersonality.toLowerCase()} ${formData.shopkeeperRace.toLowerCase()} who runs the shop with dedication.`
    },
    items: mockItems
  }
}

function generateMidjourneyPrompt(
  shopkeeper: { name: string; race: string; personality: string },
  storeType: string,
  location: string
): string {
  // Create a detailed Midjourney v7 prompt optimized for fantasy character portraits
  const personalityDescriptors = shopkeeper.personality.toLowerCase()

  // Extract key personality traits for visual representation
  let visualTraits = ''
  if (personalityDescriptors.includes('friendly') || personalityDescriptors.includes('jovial')) {
    visualTraits = 'warm smile, welcoming expression, bright eyes'
  } else if (personalityDescriptors.includes('grumpy') || personalityDescriptors.includes('irritable')) {
    visualTraits = 'furrowed brow, stern expression, intense gaze'
  } else if (personalityDescriptors.includes('mysterious') || personalityDescriptors.includes('secretive')) {
    visualTraits = 'hooded, shadowy lighting, enigmatic smile'
  } else if (personalityDescriptors.includes('eccentric') || personalityDescriptors.includes('quirky')) {
    visualTraits = 'wild hair, unusual accessories, animated expression'
  } else if (personalityDescriptors.includes('greedy')) {
    visualTraits = 'calculating eyes, sly grin, counting coins'
  } else if (personalityDescriptors.includes('wise')) {
    visualTraits = 'weathered face, knowing eyes, calm demeanor'
  } else if (personalityDescriptors.includes('nervous') || personalityDescriptors.includes('paranoid')) {
    visualTraits = 'wide eyes, fidgeting hands, anxious expression'
  } else {
    visualTraits = 'expressive face, detailed features'
  }

  const midjourneyPrompt = `${shopkeeper.race} shopkeeper portrait, ${visualTraits}, behind counter of ${storeType} shop, ${location} setting, fantasy D&D character art, detailed face and clothing, medieval fantasy, warm atmospheric lighting, shop interior with ${storeType} merchandise, intricate details, professional fantasy illustration --ar 1:1 --v 7`

  return midjourneyPrompt
}

// Kept for reference if you want to re-enable automatic DALL-E generation
// async function generateShopkeeperImage(
//   shopkeeper: { name: string; race: string; personality: string },
//   storeType: string,
//   location: string
// ): Promise<string> {
//   try {
//     const imagePrompt = `A fantasy portrait of a ${shopkeeper.race} shopkeeper in a ${storeType} store. ${shopkeeper.personality}. Medieval fantasy art style, detailed character portrait, warm lighting, standing behind a counter with relevant merchandise in the background. Located in a ${location} setting. Digital art, high quality, D&D character art style.`
//
//     const response = await openai.images.generate({
//       model: 'dall-e-3',
//       prompt: imagePrompt,
//       n: 1,
//       size: '1024x1024',
//       quality: 'standard',
//     })
//
//     return response.data[0].url || ''
//   } catch (error) {
//     console.error('Error generating image:', error)
//     return '' // Return empty string if image generation fails
//   }
// }
