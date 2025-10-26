export type Language = 'pt' | 'en'

export interface Translations {
  welcome: string
  placeholder: string
  loading: string
  error: string
  errorDetails: string
  header: {
    title: string
  }
}

const translations: Record<Language, Translations> = {
  pt: {
    welcome: '🎃 Booo! Bem-vindo ao Hello Chat! Sou seu assistente assustador de Halloween. Pergunte-me sobre fatos do Halloween, histórias assustadoras, ideias de fantasias, tradições ou qualquer coisa macabra! Qual tópico aterrorizante você gostaria de explorar? 👻',
    placeholder: 'Pergunte-me sobre Halloween...',
    loading: '💀 Digerindo pensamentos assustadores...',
    error: '💀 Ops! Algo assustador aconteceu. Se você continuar recebendo este erro, certifique-se de que sua chave da API Gemini está configurada no arquivo .env.local. Veja SETUP.md para instruções!',
    errorDetails: 'Erro',
    header: {
      title: 'Hello Chat'
    }
  },
  en: {
    welcome: '🎃 Booo! Welcome to Hello Chat! I\'m your spooky Halloween assistant. Ask me about Halloween facts, scary stories, costume ideas, traditions, or anything creepy! What frightful topic would you like to explore? 👻',
    placeholder: 'Ask me about Halloween...',
    loading: '💀 Digesting spooky thoughts...',
    error: '💀 Oops! Something spooky happened. If you keep getting this error, make sure your Gemini API key is configured in .env.local file. See SETUP.md for instructions!',
    errorDetails: 'Error',
    header: {
      title: 'Hello Chat'
    }
  }
}

export function getTranslations(lang: Language): Translations {
  return translations[lang]
}

