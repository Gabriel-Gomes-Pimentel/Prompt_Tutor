# Prompt Tutor — Agente de Inteligência de Arquitetura

Projeto para evolução contínua de requisitos e decisões arquiteturais a partir de prompts de desenvolvedor, com atualização automática do documento `skill_document.md`.

## Visão Geral

Este projeto implementa uma API em Node.js/Express que:

- recebe prompts técnicos via endpoint REST;
- extrai requisitos funcionais e não funcionais;
- registra componentes lógicos e decisões arquiteturais;
- atualiza automaticamente o documento de memória arquitetural (`skill_document.md`);
- opera com LLM (`mode: "llm"`) e fallback local (`mode: "fallback"`) quando a OpenAI não estiver disponível.

## Arquitetura da Solução

Componentes principais:

- `api/src/index.js`: inicialização da API, rotas HTTP, health check e frontend estático.
- `api/src/engine.js`: orquestra análise do prompt (LLM/fallback) e padroniza respostas.
- `api/src/skillManager.js`: leitura e atualização do `skill_document.md` por seção.
- `api/public/*`: frontend básico para envio de prompts e visualização da resposta.
- `skill_document.md`: memória arquitetural evolutiva do projeto.

## Stack Tecnológica

- Node.js + Express
- LangChain (`@langchain/openai`)
- Dotenv
- Frontend estático (HTML/CSS/JS)

## Pré-requisitos

- Node.js 18+ (recomendado LTS atual)
- npm 9+

## Configuração de Ambiente

Crie o arquivo `api/.env`:

```env
OPENAI_API_KEY=sua_chave
OPENAI_MODEL=gpt-4o-mini
ENABLE_LOCAL_FALLBACK=true
PORT=3000
```

Observações:

- `OPENAI_MODEL` é opcional (padrão: `gpt-4o-mini`).
- Com `ENABLE_LOCAL_FALLBACK=true`, a API continua funcional mesmo sem quota da OpenAI.

## Como Executar

Na raiz do projeto:

```bash
npm run start
```

Aplicação disponível em:

- Frontend: `http://localhost:3000`
- Health check: `http://localhost:3000/health`

Parar o servidor:

```bash
npm run stop
```

## Uso da API

### `GET /health`

Resposta esperada:

```json
{ "status": "ok" }
```

### `POST /api/analyze-prompt`

Exemplo de payload:

```json
{
  "developerPrompt": "Adicionar endpoint de cadastro de usuário com e-mail e senha"
}
```

Exemplo de resposta:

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
    "mode": "fallback",
    "fallbackReasonCode": "INSUFFICIENT_QUOTA",
    "fallbackReasonMessage": "Cota da OpenAI excedida. Usando fallback local."
  }
}
```

## Fluxo de Evolução do Documento

1. Usuário envia prompt (frontend ou API).
2. `engine` extrai requisitos/decisões (LLM ou fallback).
3. `skillManager` atualiza as seções do `skill_document.md`.
4. Resposta JSON retorna o que foi extraído e o modo de execução.

## Boas Práticas e Segurança

- Nunca versionar `api/.env` (já coberto no `.gitignore`).
- Rotacionar imediatamente chaves expostas acidentalmente.
- Manter `ENABLE_LOCAL_FALLBACK=true` para resiliência em ambiente de desenvolvimento.
- Validar periodicamente duplicidade de entradas no `skill_document.md`.

## Limitações Atuais

- Pode haver repetição de itens em execuções sucessivas com prompts parecidos.
- Qualidade semântica é superior com `mode: "llm"`; fallback é heurístico.

## Melhorias Recomendadas (Roadmap)

- Deduplicação automática de itens no `skill_document.md`.
- Normalização de termos e taxonomia arquitetural.
- Testes automatizados para `engine` e `skillManager`.
- Controle de versão do skill document com rollback.

## Estrutura de Pastas

```text
NovaIdeia/
├─ api/
│  ├─ public/
│  ├─ src/
│  ├─ .env
│  ├─ package.json
│  └─ README.md
├─ skill_document.md
├─ ISO_42010.pdf
└─ package.json
```

