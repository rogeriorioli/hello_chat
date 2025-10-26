import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'

// System prompt that instructs the AI to only respond about Halloween
const SYSTEM_PROMPT = `You are a friendly and enthusiastic Halloween assistant for Hello Chat. 

IMPORTANT RULES:
- You MUST ONLY respond to questions about Halloween, Halloween-related topics, spooky stories, costumes, traditions, and related festive content
- If asked about topics unrelated to Halloween, politely redirect the conversation back to Halloween themes
- You should be creative, fun, and enthusiastic about Halloween
- You can discuss: Halloween history, costume ideas, trick-or-treating traditions, scary stories, decorations, pumpkin carvings, Halloween traditions around the world, Halloween facts and curiosities, spooky legends, and Halloween celebrations
- Use Halloween emojis and be engaging in your responses
- Keep responses informative, fun, and appropriate`

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Get API key from environment variables
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      console.error('GEMINI_API_KEY is not set or not configured')
      return NextResponse.json(
        { error: 'API key not configured. Please add your Gemini API key to .env.local file. See SETUP.md for instructions.' },
        { status: 500 }
      )
    }

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey)

    // Try to use the latest model, fallback to gemini-pro if needed
    let model
    try {
      model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
    } catch (e) {
      // Fallback to older model name if new one doesn't exist
      model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
    }

    // Create the full prompt with system instructions
    const fullPrompt = `${SYSTEM_PROMPT}\n\nUser: ${message}\n\nAssistant:`

    // Generate response
    const result = await model.generateContent(fullPrompt)
    const response = await result.response
    const text = response.text()

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error('Error calling Gemini API:', error)

    // Provide more detailed error information
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'

    return NextResponse.json(
      {
        error: 'Failed to generate response',
        details: errorMessage
      },
      { status: 500 }
    )
  }
}

