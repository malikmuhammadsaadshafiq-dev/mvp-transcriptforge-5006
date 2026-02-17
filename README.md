<div align="center">

# TranscriptForge

**Processes raw meeting transcript files (VTT/SRT/TXT) to remove filler words, fix grammar, and extract structured action items with assigned owners using LLM analysis.**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![API Routes](https://img.shields.io/badge/API%20Routes-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Meeting transcripts from Zoom/Teams are full of filler words, grammatical errors, and buried action items that require manual cleanup before sharing or archiving.

## Who Is This For?

Executive assistants, product managers, and team leads who need to distribute clean meeting minutes and ensure follow-up tasks are captured without manual note-taking.


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Uploads transcript files and calls GPT-4/Claude API to remove filler words ('um', 'uh') and correct punctuation while preserving speaker labels**
- **Uses function calling to extract action items with assignee names and due dates into structured JSON**
- **Exports cleaned Markdown or PDF with highlighted action items and generates ICS calendar invites for deadlines**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| API Routes | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-transcriptforge.git
cd mvp-transcriptforge
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Uploads transcript files and calls GPT-4/Claude API to remove filler words ('um', 'uh') and correct punctuation while preserving speaker labels**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Uses function calling to extract action items with assignee names and due dates into structured JSON**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Exports cleaned Markdown or PDF with highlighted action items and generates ICS calendar invites for deadlines**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
