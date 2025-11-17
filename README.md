# Social Media Agent

An AI-powered autonomous agent that creates and posts content to Instagram and Facebook without human intervention.

## Features

- 🤖 Autonomous content generation using GPT-4
- 🎨 Automatic image generation using DALL-E 3
- 📱 Direct posting to Instagram and Facebook
- 🔄 Support for both platforms simultaneously
- 💬 Intelligent captions and hashtags
- ✨ Beautiful web interface

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Getting Social Media Credentials

### Facebook
1. Go to [Meta Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login and Pages API products
4. Get your Page ID from your Facebook Page settings
5. Generate a Page Access Token from Graph API Explorer
6. Make sure your token has `pages_manage_posts` and `pages_read_engagement` permissions

### Instagram
1. Convert your Instagram account to a Business Account
2. Connect it to a Facebook Page
3. Use the same access token from Facebook
4. Get your Instagram Business Account ID from Graph API:
   - Visit: `https://graph.facebook.com/v18.0/me/accounts?access_token=YOUR_TOKEN`
   - Find your Instagram account ID

## How It Works

1. **User Input**: Enter a topic and select platforms
2. **Content Generation**: GPT-4 creates engaging captions and hashtags
3. **Image Generation**: DALL-E 3 generates a relevant image
4. **Autonomous Posting**: The agent posts to selected platforms without intervention
5. **Results**: View success status and post IDs

## Tech Stack

- Next.js 14
- TypeScript
- OpenAI API (GPT-4 + DALL-E 3)
- Facebook Graph API
- Instagram Graph API

## API Endpoints

- `POST /api/post` - Create and post content

## Deployment

Deploy to Vercel:
```bash
vercel deploy --prod
```

Make sure to add your `OPENAI_API_KEY` to Vercel environment variables.

## License

MIT