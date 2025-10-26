# 🎃 Configuração da Chave API do Gemini

## Como Obter sua Chave API

1. Acesse: https://makersuite.google.com/app/apikey
2. Faça login com sua conta Google
3. Clique em "Create API Key"
4. Copie a chave gerada

## Como Configurar

1. Abra o arquivo `.env.local` na raiz do projeto

2. Cole sua chave API (substitua `your_gemini_api_key_here`):
```env
GEMINI_API_KEY=SUA_CHAVE_AQUI
```

3. Reinicie o servidor de desenvolvimento:
```bash
npm run dev
```

## Verificar se Funcionou

1. Abra o navegador em http://localhost:3000
2. Digite uma mensagem relacionada ao Halloween
3. Se aparecer um erro, verifique:
   - A chave está correta no `.env.local`?
   - Você copiou a chave completa (sem espaços extras)?
   - O arquivo `.env.local` está na raiz do projeto?

## Erros Comuns

### "Server configuration error"
→ A chave API não foi encontrada. Verifique se o arquivo `.env.local` existe e contém `GEMINI_API_KEY=...`

### "Failed to generate response"
→ Pode ser que:
1. A chave API seja inválida ou expirada
2. A chave não tenha permissões
3. Há problemas de conexão com a API do Google

### "API key not valid"
→ Obtenha uma nova chave em: https://makersuite.google.com/app/apikey

## Dica
Se estiver usando Git, certifique-se de que `.env.local` está no `.gitignore` para não expor sua chave!

