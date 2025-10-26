# Sistema de Tradução

Este diretório contém o sistema de internacionalização (i18n) do Hello Chat.

## Estrutura

### `translations.ts`
- Define os idiomas suportados (pt, en)
- Contém todas as strings traduzidas da aplicação
- Função `getTranslations()` para recuperar traduções por idioma

## Como Adicionar Novos Idiomas

1. Abra `lib/translations.ts`
2. Adicione o novo idioma ao tipo `Language`:
```typescript
export type Language = 'pt' | 'en' | 'es' // exemplo: adicionar espanhol
```

3. Adicione as traduções no objeto `translations`:
```typescript
es: {
  welcome: '🎃 ¡Boo! ¡Bienvenido a Hello Chat! ...',
  placeholder: 'Pregúntame sobre Halloween...',
  // ... outras traduções
}
```

4. Adicione um botão no seletor de idioma em `app/page.tsx`:
```typescript
<button onClick={() => setLanguage('es')}>
  🇪🇸 ES
</button>
```

## Variáveis Disponíveis

- `welcome` - Mensagem de boas-vindas
- `placeholder` - Texto do placeholder do input
- `loading` - Texto durante carregamento
- `error` - Mensagem de erro genérica
- `errorDetails` - Título para detalhes de erro
- `header.title` - Título do header

## Como Usar

```typescript
import { getTranslations } from '@/lib/translations'

const translations = getTranslations('pt') // ou 'en'
const welcomeMessage = translations.welcome
```

