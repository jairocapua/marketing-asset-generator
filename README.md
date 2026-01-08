# 🚀 Marketing Asset Generator

**Marketing Asset Generator** is a professional-grade web application that leverages the power of **Google Gemini AI** to transform raw text into platform-optimized marketing content. Whether it's a blog post, a video transcript, or a simple brain dump, this tool crafts high-quality LinkedIn posts, engaging Twitter threads, and scene-by-scene TikTok scripts in seconds.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

---

## ✨ Features

- **Multi-Platform Generation**: Create tailored content for LinkedIn, Twitter (5-tweet threads), and TikTok (scripts with visual/audio cues).
- **AI-Powered Analysis**: Driven by the `gemini-2.0-flash-exp` model for lightning-fast and intelligent content extraction.
- **Glassmorphism UI**: A sleek, modern interface with interactive "glass-card" components and ambient background glows.
- **Real-Time Character Tracking**: Built-in validation ensures your source text is sufficient for high-quality generation.
- **Single-Click Copy**: Seamlessly copy generated assets to your clipboard with platform-specific formatting.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI Engine**: [Google Generative AI SDK](https://github.com/google/generative-ai-js)
- **Deployment**: [Vercel](https://vercel.com/) (Optimized)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 18.17.0 or higher.
- **Google AI Studio API Key**: Get yours at [aistudio.google.com](https://aistudio.google.com/).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/marketing-asset-generator.git
   cd marketing-asset-generator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory and add your key:
   ```env
   GOOGLE_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📖 Usage

1. **Input**: Paste your source content (minimum 50 characters) into the main text area.
2. **Generate**: Click "Generate Assets". The AI will analyze the tone, context, and key points.
3. **Review**: Browse through the generated LinkedIn post, Twitter thread, and TikTok script.
4. **Copy**: Use the copy button on each card to quickly save the content for publishing.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

*Built with ❤️ for content creators and marketers.*
