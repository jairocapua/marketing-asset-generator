"use client";

import { useState } from "react";
import { generateMarketingAssets, GeneratedAssets } from "./actions";
import ResultCard from "@/components/ResultCard";

export default function Home() {
  const [sourceText, setSourceText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<GeneratedAssets | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    const result = await generateMarketingAssets(sourceText);

    if (result.success && result.data) {
      setResults(result.data);
    } else {
      setError(result.error || "Something went wrong");
    }

    setIsLoading(false);
  };

  const formatTikTokScript = (
    script: { scene: number; visual: string; voiceover: string; duration: string }[]
  ) => {
    return script
      .map(
        (s) =>
          `Scene ${s.scene} (${s.duration}):\n📹 Visual: ${s.visual}\n🎙️ Voiceover: "${s.voiceover}"`
      )
      .join("\n\n");
  };

  return (
    <>
      {/* Background glows */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <main className="min-h-screen px-4 py-12 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="gradient-text">Marketing Asset Generator</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
              Transform your content into platform-perfect marketing assets.
              Paste your transcript, blog post, or any text and let AI create
              engaging content for LinkedIn, Twitter, and TikTok.
            </p>
          </header>

          {/* Input Section */}
          <section className="mb-12">
            <div className="glass-card p-6 md:p-8">
              <label
                htmlFor="source-text"
                className="block text-lg font-medium text-white mb-3"
              >
                📝 Source Text
              </label>
              <textarea
                id="source-text"
                className="source-textarea w-full h-48 md:h-64"
                placeholder="Paste your video transcript, blog post, article, or any content you want to transform into marketing assets..."
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                disabled={isLoading}
              />
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-500">
                  {sourceText.length} characters
                  {sourceText.length > 0 && sourceText.length < 50 && (
                    <span className="text-yellow-500 ml-2">
                      (minimum 50 required)
                    </span>
                  )}
                </span>
                <button
                  onClick={handleGenerate}
                  disabled={isLoading || sourceText.length < 50}
                  className="gradient-btn flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="spinner" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      Generate Assets
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Error Display */}
          {error && (
            <div className="mb-8 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-center fade-in">
              ⚠️ {error}
            </div>
          )}

          {/* Results Section */}
          {results && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                ✨ Generated Assets
              </h2>

              <div className="grid gap-6 lg:grid-cols-1">
                {/* LinkedIn Post */}
                <ResultCard
                  title="LinkedIn Post"
                  platform="linkedin"
                  copyText={results.linkedinPost}
                  content={
                    <div className="whitespace-pre-wrap">
                      {results.linkedinPost}
                    </div>
                  }
                />

                {/* Twitter Thread */}
                <ResultCard
                  title="Twitter Thread (5 Tweets)"
                  platform="twitter"
                  copyText={results.twitterThread
                    .map((tweet, i) => `${i + 1}/ ${tweet}`)
                    .join("\n\n")}
                  content={
                    <div className="space-y-4">
                      {results.twitterThread.map((tweet, index) => (
                        <div
                          key={index}
                          className="p-3 bg-white/5 rounded-lg border-l-2 border-blue-400"
                        >
                          <span className="text-blue-400 font-medium">
                            {index + 1}/
                          </span>{" "}
                          {tweet}
                        </div>
                      ))}
                    </div>
                  }
                />

                {/* TikTok Script */}
                <ResultCard
                  title="TikTok Script"
                  platform="tiktok"
                  copyText={formatTikTokScript(results.tiktokScript)}
                  content={
                    <div className="space-y-4">
                      {results.tiktokScript.map((scene) => (
                        <div
                          key={scene.scene}
                          className="p-4 bg-white/5 rounded-lg"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 bg-pink-500/30 text-pink-400 text-xs font-medium rounded">
                              Scene {scene.scene}
                            </span>
                            <span className="text-gray-500 text-xs">
                              {scene.duration}
                            </span>
                          </div>
                          <div className="mb-2">
                            <span className="text-gray-500 text-xs uppercase tracking-wide">
                              Visual:
                            </span>
                            <p className="text-gray-300">{scene.visual}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 text-xs uppercase tracking-wide">
                              Voiceover:
                            </span>
                            <p className="text-gray-300 italic">
                              &ldquo;{scene.voiceover}&rdquo;
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  }
                />
              </div>
            </section>
          )}

          {/* Footer */}
          <footer className="mt-16 text-center text-gray-500 text-sm">
            <p>
              Powered by{" "}
              <span className="gradient-text font-medium">Google Gemini</span> •
              Built with Next.js
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
