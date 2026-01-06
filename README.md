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
   - Shopkeeper details with Midjourney prompt
   - Complete item inventory with prices and descriptions

4. (Optional) Generate shopkeeper image:
   - Copy the Midjourney prompt
   - Generate image in Midjourney
   - Upload the image to your store

5. Export to Markdown for easy saving and sharing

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

## Using Midjourney for Shopkeeper Images

The app automatically generates optimized Midjourney v6.1 prompts for each shopkeeper! Here's how to use them:

### Workflow:

1. **Generate your store** - The app creates all store details including a tailored Midjourney prompt
2. **Copy the prompt** - Click the "Copy Prompt" button to copy the Midjourney prompt to your clipboard
3. **Create in Midjourney** - Paste the prompt into Midjourney (Discord, web, or app)
4. **Upload the image** - Once generated, click "Upload Image" and select your Midjourney creation
5. **Done!** - The image displays in your store, and the prompt disappears

### Prompt Features:

The generated prompts include:
- Character race and visual traits based on personality
- Store type and location context
- Optimized parameters for Midjourney v6.1 (`--ar 1:1 --style raw --v 6.1`)
- Professional fantasy art style direction
- Detailed background elements matching the store

### Example Generated Prompt:

```
portrait of a dwarf shopkeeper, warm smile, welcoming expression, bright eyes,
standing behind the counter of a weapons shop in a city, fantasy D&D character art,
detailed face and clothing, medieval fantasy setting, warm atmospheric lighting,
shop interior background with weapons merchandise visible, intricate details,
professional fantasy illustration, artstation quality --ar 1:1 --style raw --v 6.1
```

### Tips:

- You can edit the prompt before using it in Midjourney if you want specific changes
- Try generating multiple variations in Midjourney to pick your favorite
- The "Replace Image" button lets you swap images anytime
- Uploaded images are stored locally in your browser session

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
