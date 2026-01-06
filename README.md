# D&D Store Generator ⚔️

A web application that generates unique fantasy stores for your Dungeons & Dragons campaigns, complete with shopkeeper images, detailed item inventories, and immersive descriptions.

## Features

- 🏪 **Customizable Store Generation**: Choose store type, location, price range, and more
- 👤 **AI-Generated Shopkeepers**: Create unique shopkeeper characters (image generation currently disabled)
- 📜 **Dynamic Item Lists**: Generate 5-20 items with proper D&D 5e pricing and rarity
- 🎨 **Beautiful Fantasy UI**: Parchment-style interface with medieval theming
- 💾 **Export to Markdown**: Save your generated stores for easy reference

> **Note**: AI image generation is currently disabled to avoid API costs. Shopkeeper portraits will show a placeholder. To enable image generation, see the "Enable Image Generation" section below.

## Store Types

- General Store
- Weapons & Armor
- Magic Items
- Potions & Alchemy
- Books & Scrolls
- Adventuring Gear
- Exotic Goods
- Tavern & Inn

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **AI Generation**: OpenAI (GPT-4 for content, DALL-E 3 for images)
- **Deployment**: Can be deployed to Vercel, Netlify, or any Node.js host

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dnd-store-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. Fill out the store details form:
   - Enter a custom store name or leave blank for auto-generation
   - Select store type, location, and price range
   - Choose shopkeeper race and personality
   - Set number of items (5-20)
   - Add any additional details or themes

2. Click "Generate Store" and wait for the AI to create your store

3. Review the generated content:
   - Store description and atmosphere
   - Shopkeeper portrait and details
   - Complete item inventory with prices and descriptions

4. Export to Markdown for easy saving and sharing

## API Costs

This application uses OpenAI's API which incurs costs:
- **GPT-4 Turbo**: ~$0.01-0.03 per store generation (currently active)
- **DALL-E 3**: ~$0.04 per image (currently disabled)
- **Current cost per generation**: ~$0.01-0.03 (text only)

Monitor your usage at [OpenAI's usage dashboard](https://platform.openai.com/usage).

## Enable Image Generation

Image generation is currently disabled to save on API costs. To enable DALL-E 3 image generation:

1. Open `app/api/generate-store/route.ts`
2. Find the lines around line 26-33
3. Comment out the line: `const shopkeeperImageUrl = ''`
4. Uncomment the lines:
   ```typescript
   const shopkeeperImageUrl = await generateShopkeeperImage(
     storeContent.shopkeeper,
     formData.storeType,
     formData.location
   )
   ```
5. Save the file and restart your dev server

**Cost with images enabled**: ~$0.05-0.07 per store generation

## Midjourney Integration

To use Midjourney instead of DALL-E for image generation:

1. Midjourney doesn't have an official public API, but you can use third-party services like:
   - [midjourney-api](https://github.com/erictik/midjourney-api)
   - [Midjourney API by thenextleg](https://www.thenextleg.io/)

2. Modify `app/api/generate-store/route.ts`:
   - Replace the `generateShopkeeperImage` function
   - Integrate your chosen Midjourney API service
   - Update environment variables accordingly

3. Example modification:
   ```typescript
   async function generateShopkeeperImage(...) {
     // Replace DALL-E code with Midjourney API call
     const response = await midjourneyClient.imagine({
       prompt: imagePrompt,
       // Midjourney-specific options
     })
     return response.imageUrl
   }
   ```

## Customization

### Modify Store Types
Edit `app/components/StoreForm.tsx` to add new store types to the dropdown.

### Adjust Item Generation
Modify the prompt in `app/api/generate-store/route.ts` to change how items are generated.

### Change Styling
Edit `tailwind.config.ts` and `app/globals.css` to customize colors and themes.

### Add New Fields
1. Update the `StoreFormData` interface in `app/page.tsx`
2. Add form fields in `app/components/StoreForm.tsx`
3. Include new fields in the API prompt in `app/api/generate-store/route.ts`

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add `OPENAI_API_KEY` to environment variables
4. Deploy!

### Deploy to Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- Railway
- Render
- Any Node.js hosting platform

Make sure to set the `OPENAI_API_KEY` environment variable.

## Example Generated Store

```markdown
# The Gilded Grimoire

A tall, narrow building squeezed between two larger structures,
its weathered sign depicting a book with golden pages. Inside,
floor-to-ceiling shelves overflow with tomes, scrolls, and magical
writings. The air smells of old parchment and arcane ink...

Shopkeeper: Thessaly Moonwhisper (Elf)
Personality: An elderly elf who speaks in riddles and occasionally
forgets why she walked into a room, but has encyclopedic knowledge
of every book in her shop.

Items include:
- Scroll of Misty Step (Uncommon, 250 gp)
- Encyclopedia of Fey Creatures (Common, 50 gp)
- Spell Tome: Tasha's Hideous Laughter (Rare, 500 gp)
...
```

## Troubleshooting

### "Failed to generate store"
- Check that your OpenAI API key is correctly set in `.env`
- Ensure you have available credits in your OpenAI account
- Check browser console for detailed error messages

### Images not loading
- Verify the domain is whitelisted in `next.config.js`
- Check OpenAI API quotas for DALL-E
- Image generation may fail while text generation succeeds (app will still work)

### Slow generation
- Store generation typically takes 15-30 seconds
- Image generation is the slowest part
- Consider implementing caching for faster subsequent loads

## Contributing

Contributions welcome! Feel free to:
- Add new store types or locations
- Improve the UI/UX
- Add new features (inventory tracking, NPC dialogue, etc.)
- Optimize prompts for better generation
- Add alternative AI provider support

## License

MIT License - feel free to use this for your campaigns!

## Credits

Created for Dungeon Masters who need quick, creative shops for their campaigns.

## Support

If you encounter issues or have questions:
1. Check the troubleshooting section
2. Review OpenAI API documentation
3. Open an issue on GitHub

---

Happy adventuring! 🎲
