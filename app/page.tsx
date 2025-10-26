'use client'

import { useState, useRef, useEffect } from 'react'
import { getTranslations, type Language, type Translations } from '@/lib/translations'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Home() {
  const [language, setLanguage] = useState<Language>('pt')
  const translations = getTranslations(language)

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: translations.welcome
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Update welcome message when language changes
  useEffect(() => {
    const currentTranslations = getTranslations(language)
    setMessages(prev => {
      if (prev.length === 1 && prev[0].role === 'assistant') {
        return [{ ...prev[0], content: currentTranslations.welcome }]
      }
      return prev
    })
  }, [language])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      })

      const data = await response.json()

      // Handle errors from the API
      if (data.error) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `💀 ${translations.errorDetails}: ${data.error} ${data.details ? `(${data.details})` : ''}`
        }])
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
      }
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: translations.error
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-halloween-dark via-purple-900 to-halloween-dark">
      {/* Header */}
      <header className="border-b border-halloween-orange/30 bg-black/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl ghost-animation">🎃</div>
            <h1 className="text-2xl font-bold text-halloween-orange">
              Hello <span className="text-white">Chat</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLanguage('pt')}
                className={`px-3 py-1 rounded-lg transition-colors ${language === 'pt'
                  ? 'bg-halloween-orange text-black font-semibold'
                  : 'bg-halloween-dark text-white hover:bg-halloween-orange/20'
                  }`}
              >
                🇧🇷 PT
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg transition-colors ${language === 'en'
                  ? 'bg-halloween-orange text-black font-semibold'
                  : 'bg-halloween-dark text-white hover:bg-halloween-orange/20'
                  }`}
              >
                🇺🇸 EN
              </button>
            </div>
            <div className="flex gap-2 text-2xl">
              <span className="ghost-animation">👻</span>
              <span className="ghost-animation" style={{ animationDelay: '0.5s' }}>🦇</span>
              <span className="ghost-animation" style={{ animationDelay: '1s' }}>🧛</span>
            </div>
          </div>
        </div>
      </header>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${msg.role === 'user'
                  ? 'bg-halloween-orange text-black'
                  : 'bg-black/60 text-white border border-halloween-orange/30'
                  }`}
              >
                <div className="flex items-start gap-2">
                  {msg.role === 'assistant' && (
                    <span className="text-xl flex-shrink-0">🎃</span>
                  )}
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-lg p-4 bg-black/60 text-white border border-halloween-orange/30">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎃</span>
                  <div className="flex gap-1">
                    <span className="animate-pulse">💀</span>
                    <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>⚰️</span>
                    <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>🕷️</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Form */}
      <div className="border-t border-halloween-orange/30 bg-black/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={translations.placeholder}
              className="flex-1 bg-halloween-dark border border-halloween-orange/30 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-halloween-orange focus:ring-1 focus:ring-halloween-orange"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-halloween-orange text-black font-semibold px-6 py-3 rounded-lg hover:bg-halloween-orange/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? '⏳' : '💀'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

