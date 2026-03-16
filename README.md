# T&F Content Suite

A lightweight AI-powered business content toolkit built with Node.js, Express, and Anthropic Claude API.

## Features
- **Ghostwriter**: LinkedIn posts, X threads, emails, captions.
- **Content Strategist**: 30-day calendars, positioning, themes.
- **Business Copywriter**: Landing pages, descriptions, ads, sales messages.
- **Lead Finder**: Target audience, outreach, funnels.

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add your Anthropic API key:
   ```env
   ANTHROPIC_API_KEY=your_api_key_here
   ```

## Running Locally

Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## Deployment

### Deploy to Railway
1. Push your code to a GitHub repository.
2. Connect your GitHub repo to [Railway](https://railway.app/).
3. Add the `ANTHROPIC_API_KEY` environment variable in the Railway dashboard.
4. Railway will automatically detect the `start` script and deploy the app.

### Pushing to GitHub
```bash
git init
git add .
git commit -m "Initial commit: T&F Content Suite"
git remote add origin <your-repo-url>
git push -u origin main
```

## Tech Stack
- **Frontend**: Vanilla JavaScript, HTML5, Tailwind CSS.
- **Backend**: Node.js, Express.
- **AI**: Anthropic Claude 3 Haiku.
