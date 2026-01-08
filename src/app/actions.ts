"use server";

import { GoogleGenerativeAI, SchemaType, Schema } from "@google/generative-ai";

export interface GeneratedAssets {
    linkedinPost: string;
    twitterThread: string[];
    tiktokScript: {
        scene: number;
        visual: string;
        voiceover: string;
        duration: string;
    }[];
}

export interface GenerateResult {
    success: boolean;
    data?: GeneratedAssets;
    error?: string;
}

const responseSchema: Schema = {
    type: SchemaType.OBJECT,
    properties: {
        linkedinPost: {
            type: SchemaType.STRING,
            description: "A professional LinkedIn post with emojis and a hook",
        },
        twitterThread: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            description: "An array of 5 punchy tweets for a Twitter thread",
        },
        tiktokScript: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    scene: { type: SchemaType.NUMBER, description: "Scene number" },
                    visual: {
                        type: SchemaType.STRING,
                        description: "What appears on screen",
                    },
                    voiceover: {
                        type: SchemaType.STRING,
                        description: "What the narrator says",
                    },
                    duration: {
                        type: SchemaType.STRING,
                        description: "Duration of scene (e.g., 3-5 seconds)",
                    },
                },
                required: ["scene", "visual", "voiceover", "duration"],
            },
            description: "Scene-by-scene TikTok script breakdown",
        },
    },
    required: ["linkedinPost", "twitterThread", "tiktokScript"],
};

export async function generateMarketingAssets(
    sourceText: string
): Promise<GenerateResult> {
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
        return {
            success: false,
            error: "API key not configured. Please add GOOGLE_API_KEY to .env.local",
        };
    }

    if (!sourceText || sourceText.trim().length < 50) {
        return {
            success: false,
            error: "Please provide at least 50 characters of source text.",
        };
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);

        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash-exp",
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.8,
                maxOutputTokens: 4096,
            },
        });

        const prompt = `You are an expert social media marketer. Analyze the following source text and generate marketing content for three platforms.

SOURCE TEXT:
"""
${sourceText}
"""

Generate the following:

1. **LinkedIn Post**: Create a professional, engaging LinkedIn post.
   - Start with a powerful hook (first line should grab attention)
   - Use relevant emojis strategically (not too many, professional tone)
   - Include 3-5 key insights or takeaways
   - End with a call-to-action and relevant hashtags
   - Keep it between 150-300 words

2. **Twitter Thread**: Create exactly 5 tweets.
   - Tweet 1: Hook that makes people want to read more
   - Tweets 2-4: Key insights, one per tweet
   - Tweet 5: Summary with call-to-action
   - Each tweet must be under 280 characters
   - Include relevant hashtags in the last tweet

3. **TikTok Script**: Create a scene-by-scene video script (5-7 scenes).
   - Each scene should have: scene number, visual description, voiceover text, duration
   - Make it energetic and engaging for short-form video
   - Include a hook in the first scene
   - Total video length should be 45-60 seconds

Return ONLY a valid JSON object with no markdown formatting.`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        const parsed: GeneratedAssets = JSON.parse(text);

        return {
            success: true,
            data: parsed,
        };
    } catch (error) {
        console.error("Gemini API error:", error);
        return {
            success: false,
            error:
                error instanceof Error
                    ? error.message
                    : "Failed to generate content. Please try again.",
        };
    }
}
