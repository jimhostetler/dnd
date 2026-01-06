import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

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
  const prompt = `You are a creative Dungeon Master creating a unique fantasy store for a D&D campaign.

Generate a store based on these requirements:
- Store Type: ${formData.storeType}
- Location: ${formData.location}
- Price Range: ${formData.priceRange}
- Shopkeeper Race: ${formData.shopkeeperRace}
- Shopkeeper Personality: ${formData.shopkeeperPersonality}
- Number of Items: ${formData.numberOfItems}
${formData.additionalDetails ? `- Additional Details: ${formData.additionalDetails}` : ''}
${formData.storeName ? `- Store Name: ${formData.storeName}` : '- Generate an appropriate store name'}

Create a JSON response with the following structure:
{
  "storeName": "Creative store name",
  "description": "2-3 paragraphs describing the store's appearance, atmosphere, and history",
  "shopkeeper": {
    "name": "Shopkeeper's name (appropriate for their race)",
    "race": "The race (match the input)",
    "personality": "2-3 sentences describing their personality and mannerisms"
  },
  "items": [
    {
      "name": "Item name",
      "type": "Item category (weapon, armor, potion, scroll, adventuring gear, etc.)",
      "rarity": "Common/Uncommon/Rare/Very Rare/Legendary",
      "price": "Price in D&D currency (e.g., '50 gp', '100 sp')",
      "description": "1-2 sentences describing the item and any special features"
    }
  ]
}

Important guidelines:
- Make items appropriate for the store type and price range
- Distribute item rarities appropriately (more common items, fewer rare/legendary)
- Include creative and unique items, not just standard PHB items
- Make the store description immersive and detailed
- Price items according to D&D 5e guidelines and the specified price range
- Give the shopkeeper a memorable personality quirk

Return ONLY the JSON, no additional text.`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are a creative D&D content generator. Always respond with valid JSON only.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.9,
  })

  const content = completion.choices[0].message.content
  if (!content) {
    throw new Error('No content generated')
  }

  return JSON.parse(content)
}

function generateMidjourneyPrompt(
  shopkeeper: { name: string; race: string; personality: string },
  storeType: string,
  location: string
): string {
  // Create a detailed Midjourney v6 prompt optimized for fantasy character portraits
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

  const midjourneyPrompt = `portrait of a ${shopkeeper.race} shopkeeper, ${visualTraits}, standing behind the counter of a ${storeType} shop in a ${location}, fantasy D&D character art, detailed face and clothing, medieval fantasy setting, warm atmospheric lighting, shop interior background with ${storeType} merchandise visible, intricate details, professional fantasy illustration, artstation quality --ar 1:1 --style raw --v 6.1`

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
