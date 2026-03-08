# Skill do Projeto

## Contexto do Projeto
Um micro-SaaS que cria uma camada de skill de projeto para desenvolvimento assistido por IA. Essa skill atua como uma memória arquitetural persistente que interpreta descrições de arquitetura ISO/IEC 42010 para estabelecer o contexto inicial do sistema e se atualiza continuamente com base em prompts de desenvolvedores. O objetivo principal é garantir que todo código gerado permaneça consistente com a arquitetura do sistema, boas práticas e restrições.

## Stakeholders
* **Desenvolvedores**: Dependem do sistema para orientar a geração de código por IA.
* **Arquitetos de Software**: Precisam de garantia de que o código gerado respeita a arquitetura base.
* **Modelos de IA**: Consomem o documento de skill como contexto delimitado para geração.
* **Administradores de Sistema/DevOps**: Implantam e mantêm a infraestrutura do micro-SaaS.

## Preocupações dos Stakeholders
* **Corretude**: Garantir que o contexto de IA reflita com precisão as restrições arquiteturais.
* **Desempenho**: Velocidade de processamento de documentos arquiteturais ISO complexos.
* **Segurança**: Proteção contra vazamento de documentos arquiteturais proprietários.
* **Escalabilidade**: Capacidade de lidar com contextos de projeto cada vez maiores e mais complexos.
* **Manutenibilidade**: Garantir que o documento evolutivo de skill permaneça organizado e sem contradições.
* **Confiabilidade**: Extração consistente de requisitos independentemente do formato do documento.

## Requisitos Funcionais
* **Processamento de Documento ISO**: Aceitar, interpretar e extrair conteúdos estruturais de documentos ISO (ex.: descrições ISO/IEC 42010) para inicializar a arquitetura do projeto.
* **Evolução Automática de Skill**: Analisar automaticamente cada prompt recebido de desenvolvedor para detectar novos requisitos funcionais e não funcionais e atualizar o documento de Skill do Projeto com segurança.
* **Injeção de Contexto**: Fornecer contexto arquitetural formatado para injeção em futuros prompts de codificação com IA.
* **Detecção de Desvio Arquitetural**: Interceptar prompts e código gerado para identificar potenciais violações ou desvios em relação à baseline arquitetural persistida no Skill do Projeto.
* **Gestão de Identidade de Usuário**: Fornecer cadastro, autenticação e gerenciamento de sessão com segurança.
* **Gestão de Projetos**: Permitir criação, gerenciamento e isolamento de projetos distintos.
* **Geração de Skill de Projeto**: Permitir criação dinâmica de skills iniciais de projeto com base em entradas do usuário.
* **Interação com Modelo de IA**: Fornecer uma interface robusta para processar interações com modelos de IA via prompts.
* **Interface de Integração**: Expor todas as funcionalidades principais por meio de API REST documentada.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Implementar autenticação JWT para rotas protegidas da API.
* **[EVOLUÍDO]**: Armazenar dados temporários de prompts gerados em cache Redis.
* **[EVOLUÍDO]**: Tratar alteração solicitada no prompt do desenvolvedor: Adicionar PostgreSQL com migrações, índice para buscas por projeto, paginação nas listagens e política de backup diário com retenção de 30 dias.
* **[EVOLUÍDO]**: Tratar alteração solicitada no prompt do desenvolvedor: Adicionar endpoint de cadastro de usúario com o email e a senha
* **[EVOLUÍDO]**: Tratar alteração solicitada no prompt do desenvolvedor: Quero adicionar uma tela de configurações
* **[EVOLUÍDO]**: Tratar alteração solicitada no prompt do desenvolvedor: Adicionar tela de cadastro
* **[EVOLUÍDO]**: Tratar alteração solicitada no prompt do desenvolvedor: Adicionar imagem da empresa


## Requisitos Não Funcionais
* **Desempenho**: O tempo de resposta da API REST que fornece injeção de contexto deve ser sub-segundo para evitar latência no ciclo de feedback com IA.
* **Segurança**: Aplicar autenticação e autorização rigorosas (RBAC) para garantir isolamento total dos dados de tenant (prompts, skills). Processamento de documentos seguro e isolado para evitar exposição de documentos proprietários.
* **Escalabilidade**: A API REST Node.js deve ser stateless para escalar horizontalmente de forma transparente e suportar centenas de requisições concorrentes de injeção de contexto durante fases ativas de desenvolvimento.
* **Confiabilidade**: Mecanismos de alta disponibilidade para evitar falhas das ferramentas de IA caso o SaaS fique indisponível.
* **Observabilidade**: Logging e monitoramento exaustivos sobre atualização da Skill do Projeto, saúde do sistema e métricas de interação com IA (uso de tokens, latência).
* **Manutenibilidade**: O sistema deve impor forte separação de responsabilidades entre roteamento da API, lógica de negócio e acesso a banco para sustentar evolução de longo prazo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.
* **[EVOLUÍDO]**: Aplicar limitação de taxa para proteção contra tráfego abusivo.


## Estilo de Arquitetura
* **Arquitetura Modular** separando responsabilidades de Ingestão, Processamento e Apresentação.
* **Microsserviços RESTful** com suporte a análise assíncrona de documentos e exposição de operações CRUD padrão para projetos/skills.

## Visões de Arquitetura

### Visão Lógica
* **Módulo de Autenticação**: Gerencia identidades seguras de usuário, sessões de login e emissão de tokens JWT.
* **API de Gestão de Projetos**: Trata o ciclo de vida (CRUD) de projetos isolados de desenvolvedores.
* **Engine de Parsing de Documentos**: Responsável por extrair texto e estrutura de artefatos enviados.
* **Engine de Inteligência Arquitetural**: Motor central responsável por:
  * Analisar prompts de desenvolvedor e código gerado.
  * Extrair dinamicamente novos elementos arquiteturais, requisitos funcionais e não funcionais.
  * Detectar desvio arquitetural e interromper geração quando restrições rígidas forem violadas.
* **Memória de Evolução de Skill**: Núcleo responsável por persistir o estado do Skill do Projeto, aplicar atualizações com segurança e anexar o Log de Evolução da Skill a partir das saídas da engine de inteligência.
* **Gateway de LLM**: Interface gerenciada que media interações assíncronas e geração de prompts com modelos externos de IA.
* **Interface de Injeção de Prompt**: Camada de API REST que interage diretamente com plugins de IDE ou ferramentas de desenvolvedor para injetar contexto.
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Módulo de autenticação (middleware de emissão/validação de JWT)
* **[EVOLUÍDO]**: Middleware de rate limiting
* **[EVOLUÍDO]**: Camada de cache Redis


### Visão de Desenvolvimento
* Aplicar o **Padrão Adapter** na ingestão de documentos para lidar com diferentes formatos sem alterar a lógica principal de extração.
* Aplicar o **Padrão Strategy** para validação de requisitos contra boas práticas especificadas.

### Visão de Implantação
* **Backend Containerizado**: Aplicações Node.js REST API em Docker para implantações altamente escaláveis.
* **Banco Relacional Gerenciado**: PostgreSQL otimizado para integridade transacional de metadados de usuário e projeto.
* **Banco Vetorial/Documental Gerenciado**: Para recuperação rápida de contextos arquiteturais.

## Stack de Tecnologia
* **Linguagens**: JavaScript/TypeScript (API/Backend principal), Python (opcional, para microsserviços específicos de parsing complexo).
* **Frameworks**: Node.js com Express/NestJS para expor API REST, LangChain/LlamaIndex para raciocínio avançado com LLM.
* **Bancos de Dados**: PostgreSQL (armazenamento relacional principal para usuários/projetos). Banco vetorial adicional (ex.: Pinecone/Milvus) para buscas semânticas de contexto.
* **Infraestrutura**: Docker, contêineres em nuvem escaláveis (ex.: AWS ECS/EKS).

## Decisões Arquiteturais
* **Paradigma de API**: O sistema exporá funcionalidades estritamente via API REST para garantir integração padronizada com múltiplos plugins de IDE e tipos de cliente.
* **Stack Tecnológica Primária**: Node.js foi escolhido para o backend devido ao ecossistema e capacidade de processamento assíncrono. PostgreSQL foi escolhido como banco principal para forte integridade relacional dos dados de tenant.
* **Ingestão ISO-First**: A principal fonte de verdade para arquitetura e requisitos iniciais dependerá exclusivamente de documentos ISO/IEC 42010 enviados pelo usuário.
* **Atualizações Incrementais**: Todas as atualizações subsequentes geradas por prompts serão tratadas como patches sobre o estado inicial derivado de ISO, sem apagar o contexto original.
* **Padrão de Modelagem Arquitetural**: A representação interna de conhecimento utiliza estritamente definições ISO/IEC 42010 (Stakeholders, Preocupações, Visões).
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar autenticação JWT stateless para autorização das requisições.
* **[EVOLUÍDO]**: Aplicar política de limite de requisições por cliente nos endpoints da API.
* **[EVOLUÍDO]**: Usar Redis como cache efêmero para reduzir latência de processamentos repetidos.


## Restrições
* **Privacidade de Dados**: Documentos de arquitetura enviados por usuários não podem ser usados para treinar LLMs públicos externos.
* **Imutabilidade da Baseline**: As restrições de baseline derivadas do documento ISO inicial não podem ser totalmente sobrescritas por prompts simples de desenvolvedor sem aprovação explícita de arquiteto.

## Recomendações de Boas Práticas
* **Camada de Validação**: Implementar uma camada rigorosa que sinalize qualquer prompt tentando violar guardrails arquiteturais predefinidos.
* **Versionamento**: Manter controle de versão estilo Git para o Skill do Projeto, permitindo rollback caso uma interação com IA introduza alucinações ou contradições.
* **Ciclo de Feedback**: Fornecer interface para arquitetos aprovarem manualmente restrições extraídas antes de finalizar uma nova versão do Skill do Projeto.

## Análise de Riscos Arquiteturais
* **Propagação de Desvio Arquitetural**: Sem guardrails, o código gerado pode se afastar organicamente da arquitetura ISO inicial. (Mitigação: a **Engine de Inteligência Arquitetural** impõe aderência rígida à baseline analisando todas as entradas).
* **Alucinações de IA durante armazenamento de Skill**: A engine de inteligência pode assumir incorretamente que um novo requisito representa uma mudança arquitetural válida. (Mitigação: usar estratégias robustas de prompt e exigir aprovação de arquiteto para sobrescritas críticas).
* **Limites de Tamanho de Contexto**: À medida que o projeto evolui, o Skill do Projeto pode ultrapassar o limite de tokens das LLMs utilizadas pelo desenvolvedor. (Mitigação: implementar sumarização ou RAG para geração de prompts injetados).
* **Falhas no Parsing de Documentos**: Documentos ISO complexos com formatação intensa (tabelas, diagramas) podem causar perda de dados na extração textual.

## Log de Evolução da Skill
* **[NOVO] Rascunho da Engine de Inteligência Arquitetural**: Introduziu a Engine de Inteligência para automatizar extração de requisitos, evolução de skill e detecção de desvio arquitetural em todas as interações.
* **[NOVO] Definição da Arquitetura de API e Stack**: Finalizou a decisão de expor serviços via API REST. Adotou oficialmente Node.js no backend e PostgreSQL como banco relacional.
* **[NOVO] Expansão do Domínio Funcional**: Ingeriu prompt de desenvolvedor adicionando requisitos de Autenticação de Usuário, Gestão de Projetos e interface explícita de Gateway de LLM.
* **[NOVO] Refinamento de Escalabilidade**: Atualizou requisitos não funcionais e visão de implantação para projetar explicitamente a API Node.js como stateless e containerizada para alta escalabilidade horizontal.
* **[NOVO] Contexto de Sistema Atualizado**: Transformou o formato de armazenamento de skill para a estrutura mandatória de Documento de Skill do Projeto.
* **[NOVO] Reestruturação das Dimensões ISO**: Modelou explicitamente Stakeholders, Preocupações e Visões com base nos princípios ISO 42010 derivados de interações anteriores.
* **[NOVO] Definição de Riscos Arquiteturais**: Adicionou análise sobre Limites de Tamanho de Contexto, Contradição de Informação e Falhas de Parsing.
* **[NOVO] Expansão de Requisitos Não Funcionais**: Detalhou requisitos de Desempenho, Escalabilidade e Observabilidade.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, read the docs: https://platform.openai.com/docs/guides/error-codes/api-errors.

Troubleshooting URL: https://docs.langchain.com/oss/javascript/langchain/errors/MODEL_RATE_LIMIT/
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, read the docs: https://platform.openai.com/docs/guides/error-codes/api-errors.

Troubleshooting URL: https://docs.langchain.com/oss/javascript/langchain/errors/MODEL_RATE_LIMIT/
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, read the docs: https://platform.openai.com/docs/guides/error-codes/api-errors.

Troubleshooting URL: https://docs.langchain.com/oss/javascript/langchain/errors/MODEL_RATE_LIMIT/
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: 429 You exceeded your current quota, please check your plan and billing details. For more information on this error, read the docs: https://platform.openai.com/docs/guides/error...
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.
* **[EVOLUÍDO]**: Extração por fallback aplicada (sem resposta da LLM). Motivo: Cota da OpenAI excedida. Usando fallback local.

