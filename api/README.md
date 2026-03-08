# API de Inteligência de Arquitetura

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Configure o ambiente no `.env`:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
ENABLE_LOCAL_FALLBACK=true
PORT=3000
```

- `OPENAI_MODEL` é opcional (padrão: `gpt-4o-mini`).
- `ENABLE_LOCAL_FALLBACK=false` desativa o fallback local e retorna 500 quando a LLM falhar.

## Executar

```bash
npm run start
```

A API inicia em `http://localhost:3000`.

Para encerrar o processo da API ouvindo na porta `3000`:

```bash
npm run stop
```

## Endpoints

### `GET /health`

Resposta:

```json
{
  "status": "ok"
}
```

### `POST /api/analyze-prompt`

Corpo da requisição:

```json
{
  "developerPrompt": "Adicionar autenticação JWT e limite de 100 req/min"
}
```

Resposta de sucesso:

```json
{
  "success": true,
  "message": "Inteligência arquitetural aplicada com sucesso",
  "evolutionResult": {
    "extraction": {
      "newFunctionalRequirements": [],
      "newNonFunctionalRequirements": [],
      "newLogicalComponents": [],
      "newArchitectureDecisions": [],
      "detectedDrift": [],
      "evolutionLogEntry": "..."
    },
    "documentUpdated": true,
    "mode": "llm"
  }
}
```

Quando o fallback é usado, `mode` passa a `"fallback"` e inclui:

```json
{
  "fallbackReasonCode": "INSUFFICIENT_QUOTA",
  "fallbackReasonMessage": "Cota da OpenAI excedida. Usando fallback local."
}
```

## Teste rápido

Com o servidor em execução:

```bash
npm run test:api
```
