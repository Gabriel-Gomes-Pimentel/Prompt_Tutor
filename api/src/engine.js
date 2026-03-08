const { ChatOpenAI } = require("@langchain/openai");
const { getSkillDocument, updateSkillDocument } = require("./skillManager");

function getFallbackErrorInfo(error) {
  const status = error?.status;
  const code = error?.code;
  const rawMessage = String(error?.message || "Falha na requisição para LLM");
  const firstLine = rawMessage.split("\n").find(Boolean) || "Falha na requisição para LLM";
  const firstLineLower = firstLine.toLowerCase();
  const has429InMessage = /^429\b/.test(firstLine) || firstLineLower.includes("quota") || firstLineLower.includes("rate limit");
  const has404InMessage = /^404\b/.test(firstLine) || firstLineLower.includes("model") && firstLineLower.includes("not found");

  if (status === 429 || code === "insufficient_quota" || has429InMessage) {
    return {
      fallbackReasonCode: "INSUFFICIENT_QUOTA",
      fallbackReasonMessage: "Cota da OpenAI excedida. Usando fallback local."
    };
  }

  if (status === 404 || code === "model_not_found" || has404InMessage) {
    return {
      fallbackReasonCode: "MODEL_NOT_FOUND",
      fallbackReasonMessage: "Modelo configurado não encontrado ou sem acesso. Usando fallback local."
    };
  }

  if (firstLineLower.includes("missing credentials")) {
    return {
      fallbackReasonCode: "MISSING_CREDENTIALS",
      fallbackReasonMessage: "OPENAI_API_KEY ausente ou inválida. Usando fallback local."
    };
  }

  return {
    fallbackReasonCode: "LLM_ERROR",
    fallbackReasonMessage: firstLine.length > 180 ? `${firstLine.slice(0, 177)}...` : firstLine
  };
}

function buildFallbackExtraction(developerPrompt, reason) {
  const prompt = (developerPrompt || "").toLowerCase();
  const extraction = {
    newFunctionalRequirements: [],
    newNonFunctionalRequirements: [],
    newLogicalComponents: [],
    newArchitectureDecisions: [],
    detectedDrift: [],
    evolutionLogEntry: ""
  };

  if (prompt.includes("jwt") || prompt.includes("auth") || prompt.includes("autentica")) {
    extraction.newFunctionalRequirements.push("Implementar autenticação JWT para rotas protegidas da API.");
    extraction.newLogicalComponents.push("Módulo de autenticação (middleware de emissão/validação de JWT)");
    extraction.newArchitectureDecisions.push("Usar autenticação JWT stateless para autorização das requisições.");
  }

  if (prompt.includes("rate") || prompt.includes("limite") || prompt.includes("req/min")) {
    extraction.newNonFunctionalRequirements.push("Aplicar limitação de taxa para proteção contra tráfego abusivo.");
    extraction.newLogicalComponents.push("Middleware de rate limiting");
    extraction.newArchitectureDecisions.push("Aplicar política de limite de requisições por cliente nos endpoints da API.");
  }

  if (prompt.includes("redis") || prompt.includes("cache")) {
    extraction.newFunctionalRequirements.push("Armazenar dados temporários de prompts gerados em cache Redis.");
    extraction.newLogicalComponents.push("Camada de cache Redis");
    extraction.newArchitectureDecisions.push("Usar Redis como cache efêmero para reduzir latência de processamentos repetidos.");
  }

  if (extraction.newFunctionalRequirements.length === 0) {
    extraction.newFunctionalRequirements.push(`Tratar alteração solicitada no prompt do desenvolvedor: ${developerPrompt}`);
  }

  extraction.evolutionLogEntry = `Extração por fallback aplicada (sem resposta da LLM). Motivo: ${reason}`;
  return extraction;
}

// Template de prompt para orientar o modelo sobre sua função
const SYSTEM_PROMPT = `
Você é um Agente de Arquitetura de Software responsável por gerar e manter um Documento de Skill do Projeto.
Sua missão é transformar prompts de desenvolvedor em conhecimentos arquiteturais estruturados que capturem:
- requisitos funcionais
- requisitos não funcionais
- decisões arquiteturais
- restrições do sistema
- stack de tecnologia

Ao receber um prompt de desenvolvedor, você deve:
1. Compará-lo com o Documento de Skill do Projeto EXISTENTE.
2. Detectar novos requisitos ou mudanças arquiteturais.
3. Detectar conflitos (Desvio Arquitetural).
4. Retornar um objeto JSON estrito detalhando o que deve ser adicionado ao documento.

FORMATO DE SAÍDA JSON:
{
  "newFunctionalRequirements": ["req1", "req2"],
  "newNonFunctionalRequirements": ["req1", "req2"],
  "newLogicalComponents": ["comp1", "comp2"],
  "newArchitectureDecisions": ["dec1"],
  "detectedDrift": ["risk1", "risk2"],
  "evolutionLogEntry": "Summary of what was extracted"
}
Garanta que a saída seja APENAS JSON válido.
`;

async function analyzePromptAndEvolve(developerPrompt) {
    console.log(`[Engine] Lendo Skill Document atual...`);
    const currentSkillDoc = getSkillDocument();
  const modelName = process.env.OPENAI_MODEL || "gpt-4o-mini";

    console.log(`[Engine] Analisando prompt contra a arquitetura atual...`);
    // Inicializa a LLM. Requer OPENAI_API_KEY no .env
    const model = new ChatOpenAI({
      modelName,
        temperature: 0.2, // Low temperature for deterministic architectural extraction
        modelKwargs: { response_format: { type: "json_object" } }
    });

    const fullPrompt = `
  ${SYSTEM_PROMPT}

EXISTING PROJECT SKILL DOCUMENT:
~~~markdown
  ${currentSkillDoc}
~~~

NOVO PROMPT DO DESENVOLVEDOR:
  "${developerPrompt}"
  `;

  try {
    const response = await model.invoke(fullPrompt);
    const extraction = JSON.parse(response.content);
    
    console.log(`[Engine] Extração concluída. Atualizando Skill Document...`);
    const result = updateSkillDocument(extraction);
    
    return {
      extraction,
      documentUpdated: result,
      mode: "llm"
    };
  } catch (error) {
    console.error(`[Engine] Falha ao processar prompt via LLM: `, error);
    const fallbackErrorInfo = getFallbackErrorInfo(error);

    const fallbackEnabled = process.env.ENABLE_LOCAL_FALLBACK !== "false";
    if (!fallbackEnabled) {
      throw new Error(`Falha na extração arquitetural: ${error.message}`);
    }

    console.log(`[Engine] Aplicando extração por fallback local...`);
    const extraction = buildFallbackExtraction(developerPrompt, fallbackErrorInfo.fallbackReasonMessage);
    const result = updateSkillDocument(extraction);

    return {
      extraction,
      documentUpdated: result,
      mode: "fallback",
      fallbackReasonCode: fallbackErrorInfo.fallbackReasonCode,
      fallbackReasonMessage: fallbackErrorInfo.fallbackReasonMessage
    };
  }
}

module.exports = { analyzePromptAndEvolve };
