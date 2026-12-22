/* Conteúdo dos estudos de caso (PT e EN).
   Pra editar um texto, procure o projeto pelo "slug" e mude o campo. */
window.CASOS = {
  "ai-safety": {
    file: "ai-safety.c", cover: "img/mockups/ai-safety.jpg", repo: "https://github.com/vdornelass/pi2-squad-e7",
    stack: ["C99", "Raylib", "Haskell", "Jira", "GitHub Actions"],
    pt: {
      tag: "Projeto Integrador · CESAR School · 2026.2",
      title: "AI Safety: alinhar uma IA antes que seja tarde.",
      tagline: "Jogo educativo em que você é uma AI Safety Engineer e precisa reprogramar o modelo AURA-67 com diretrizes éticas antes de um colapso.",
      meta: { ctx: "Projeto Integrador do 2º período, 5 disciplinas", role: "Líder de Engenharia de Software & QA", time: "2026.2 · squad de 8 pessoas", status: "Concluído · release v2.0.0" },
      problem: { t: "IA é tema de todo dia, mas pouca gente entende os riscos.", p: "O desafio do semestre era criar um jogo que ensinasse alfabetização em IA. Escolhemos falar de alinhamento: viés nos dados, alucinações, prompt injection e perda de supervisão humana, de um jeito que desse pra sentir na prática." },
      solution: { t: "Um jogo de ação e digitação em 3 fases.", p: "O jogador desvia de ataques da AURA-67 e digita diretrizes éticas no terminal pra elevar o Índice de Alinhamento de 0% a 100%. Cada fase é um risco real de IA.", items: ["Fase 1: viés nos dados e alucinações", "Fase 2: jailbreaks e prompt injection, que invertem os controles", "Fase 3: convergência instrumental e perda de supervisão humana", "Ranking, progresso salvo e relatório final de alinhamento"] },
      mine: { t: "Minha parte: engenharia e qualidade.", items: ["Liderei a frente de Engenharia de Software (FDS) e fui a aprovadora dessa frente na matriz RACI", "Levantei requisitos funcionais e não funcionais e escrevi o Documento de Visão e Arquitetura", "Fui responsável pelas histórias US04, US05 e US06 (efeitos adversariais, terminal de diretrizes e validação de digitação em tempo real), com diagramas de atividades", "Defini casos de teste a partir dos critérios 3Cs do Jira e acompanhei os bugs até o reteste"] },
      results: { t: "Do caos ao 100% de testes passando.", p: "Os testes de sistema eram escritos a partir dos critérios de cada card, executados com o jogo rodando e gravados em vídeo. Toda falha virava issue e só fechava depois de reteste.", stats: [["67", "casos de teste em 3 sprints"], ["27/27", "passaram na sprint final"], ["20", "histórias de usuário rastreadas"]] },
      gallery: "Telas e bastidores"
    },
    en: {
      tag: "Capstone project · CESAR School · 2026.2",
      title: "AI Safety: aligning an AI before it's too late.",
      tagline: "Educational game where you're an AI Safety Engineer who must reprogram the AURA-67 model with ethical directives before it collapses.",
      meta: { ctx: "2nd-semester capstone across 5 courses", role: "Software Engineering & QA Lead", time: "2026.2 · squad of 8", status: "Completed · release v2.0.0" },
      problem: { t: "AI is everywhere, but few people understand the risks.", p: "The semester challenge was a game that teaches AI literacy. We chose alignment: data bias, hallucinations, prompt injection and loss of human oversight, in a way you can actually feel." },
      solution: { t: "An action-and-typing game in 3 phases.", p: "The player dodges AURA-67's attacks and types ethical directives into a terminal to raise the Alignment Index from 0% to 100%. Each phase is a real AI risk.", items: ["Phase 1: data bias and hallucinations", "Phase 2: jailbreaks and prompt injection, which invert the controls", "Phase 3: instrumental convergence and loss of human oversight", "Leaderboard, saved progress and a final alignment report"] },
      mine: { t: "My part: engineering and quality.", items: ["Led Software Engineering and was the accountable approver for it in the RACI matrix", "Gathered functional and non-functional requirements and wrote the Vision and Architecture document", "Owned user stories US04, US05 and US06 (adversarial effects, directive terminal and real-time typing validation), with activity diagrams", "Wrote test cases from the Jira 3Cs criteria and tracked bugs until retest"] },
      results: { t: "From chaos to 100% of tests passing.", p: "System tests came from each card's criteria, were run with the full game and recorded on video. Every failure became an issue and was only closed after a retest.", stats: [["67", "test cases over 3 sprints"], ["27/27", "passed in the final sprint"], ["20", "traced user stories"]] },
      gallery: "Screens and behind the scenes"
    },
    shots: [
      ["img/mockups/ai-safety.jpg", "O jogo e o diagrama da US05", "The game and the US05 diagram"],
      ["img/projetos/ai-safety-1.jpg", "Fase 1 · alerta de prompt injection", "Phase 1 · prompt injection alert"],
      ["img/projetos/ai-safety-2.jpg", "Fase 2 · erro de sintaxe e ataques", "Phase 2 · syntax error and attacks"],
      ["img/casos/ai-safety-fase3.jpg", "Fase 3 · context drift", "Phase 3 · context drift"],
      ["img/casos/ai-safety-diagrama.jpg", "Diagrama de atividades da US05, que eu fiz", "US05 activity diagram, made by me"],
      ["img/casos/ai-safety-bugs.jpg", "Bug tracker da sprint 03", "Sprint 03 bug tracker"]
    ]
  },

  "gags": {
    file: "gags.tsx", cover: "img/mockups/gags.jpg", repo: "https://github.com/alicessena/GAGSHackVibe", site: "https://gag-hackavibe.vercel.app",
    stack: ["React", "TypeScript", "Tailwind", "Vibe coding", "Notion"],
    pt: {
      tag: "Hackathon · Vibe Hack Queer · CIn UFPE · 2026",
      title: "GAGS: cuidado pra viver com orgulho e segurança.",
      tagline: "Gestão de Acolhimento e Governança em Saúde. Uma plataforma que conecta a comunidade LGBTQIAPN+ a profissionais e clínicas preparados, com agendamento simples, informação confiável e respeito à privacidade. Projeto vencedor do hackathon.",
      meta: { ctx: "Vibe Hack Queer, hackathon de vibe coding do CIn UFPE", role: "Pesquisa, personas e concorrentes", time: "Junho de 2026 · em equipe", status: "🏆 1º lugar" },
      problem: { t: "Muita gente deixa de cuidar da saúde por medo.", p: "A dificuldade de acesso a um atendimento seguro, acolhedor e confiável faz milhares de pessoas LGBT+ não procurarem tratamentos a que têm direito. Segundo dados da Fiocruz e do Ministério da Saúde, 62% das pessoas trans evitaram buscar saúde por medo de preconceito e 94% já sofreram discriminação no atendimento." },
      solution: { t: "Acabar com a jornada fragmentada.", p: "Em vez de buscar informação em vários lugares e desistir no meio do caminho, a pessoa encontra o serviço certo, agenda direto e chega ao atendimento com segurança.", items: ["Busca de profissionais com índice de inclusão, pronomes e avaliações", "Especialidades como saúde mental, hormonização, PrEP e PEP", "Agendamento simples e mapa de serviços", "Biblioteca de saúde LGBTQIAPN+ revisada por profissionais", "Modelo de negócio em 4 frentes: B2C gratuito, B2B pra clínicas e operadoras, e B2G pra secretarias de saúde"] },
      mine: { t: "Minha parte: entender a dor antes da tela.", items: ["Na véspera, pesquisei com o time dores da comunidade em saúde, trabalho e segurança, antes mesmo de saber o tema", "Criei as 3 personas: Gabriel (paciente), Dra. Mariana (endocrinologista) e Ana Paula (gestora da Secretaria de Saúde)", "Fiz a análise de concorrentes e mapeei as principais barreiras de acesso", "Organizei a pesquisa num Notion compartilhado, que guiou as decisões do time"] },
      results: { t: "Primeiro hackathon, primeiro lugar.", p: "A banca recebeu o pitch muito bem. Uma das juradas, mulher trans, contou sua própria experiência de preconceito na saúde e incentivou o time a levar a ideia adiante.", stats: [["1º", "lugar no Vibe Hack Queer"], ["3", "personas criadas"], ["4", "frentes de negócio"]] },
      gallery: "Telas, pesquisa e o troféu"
    },
    en: {
      tag: "Hackathon · Vibe Hack Queer · CIn UFPE · 2026",
      title: "GAGS: care to live with pride and safety.",
      tagline: "Healthcare Welcoming and Governance. A platform connecting the LGBTQIAPN+ community to prepared professionals and clinics, with simple booking, trustworthy information and privacy. Winning project of the hackathon.",
      meta: { ctx: "Vibe Hack Queer, CIn UFPE's vibe coding hackathon", role: "Research, personas and competitors", time: "June 2026 · team project", status: "🏆 1st place" },
      problem: { t: "Many people skip healthcare out of fear.", p: "The lack of safe, welcoming and trustworthy care keeps thousands of LGBT+ people from treatments they're entitled to. According to Fiocruz and Brazil's Ministry of Health, 62% of trans people avoided seeking care for fear of prejudice and 94% have faced discrimination in care." },
      solution: { t: "Ending the fragmented journey.", p: "Instead of searching in many places and giving up halfway, people find the right service, book directly and arrive safely.", items: ["Professional search with an inclusion index, pronouns and reviews", "Specialties like mental health, hormone therapy, PrEP and PEP", "Simple booking and a services map", "LGBTQIAPN+ health library reviewed by professionals", "Business model on 4 fronts: free B2C, B2B for clinics and insurers, and B2G for health departments"] },
      mine: { t: "My part: understanding the pain before the screens.", items: ["The day before, I researched the community's pain points in health, work and safety, before we even knew the theme", "Created the 3 personas: Gabriel (patient), Dr. Mariana (endocrinologist) and Ana Paula (health department manager)", "Did the competitor analysis and mapped the main access barriers", "Organized the research in a shared Notion that guided the team's decisions"] },
      results: { t: "First hackathon, first place.", p: "The judges received the pitch very well. One of them, a trans woman, shared her own experience of prejudice in healthcare and encouraged the team to take the idea further.", stats: [["1st", "place at Vibe Hack Queer"], ["3", "personas created"], ["4", "business fronts"]] },
      gallery: "Screens, research and the trophy"
    },
    shots: [
      ["img/mockups/gags.jpg", "A plataforma GAG", "The GAG platform"],
      ["img/casos/gags-site.jpg", "Página inicial", "Home page"],
      ["img/casos/gags-tela-profissionais.jpg", "Profissionais recomendados", "Recommended professionals"],
      ["img/casos/gags-tela-especialidades.jpg", "Especialidades", "Specialties"],
      ["img/casos/gags-tela-saude.jpg", "Biblioteca de saúde", "Health library"],
      ["img/casos/gags-personas.jpg", "As personas que eu criei", "The personas I created"],
      ["img/casos/gags-barreiras.jpg", "Principais barreiras", "Main barriers"],
      ["img/casos/gags-concorrencia.jpg", "Análise de concorrentes", "Competitor analysis"],
      ["img/casos/gags-modelos.jpg", "Modelos de negócio", "Business models"],
      ["img/projetos/gags-1.jpg", "Equipe com o troféu", "Team with the trophy"],
      ["img/projetos/gags-2.jpg", "Eu e o troféu de 1º lugar", "Me and the 1st place trophy"]
    ]
  },

  "geolead": {
    file: "geolead-ai.cls", cover: "img/mockups/geolead.jpg", repo: "https://github.com/vdornelass/geolead-ai", light: true,
    stack: ["Salesforce", "Apex", "LWC", "Flows", "ViaCEP API", "Jira"],
    pt: {
      tag: "Residência Porto Digital & Capgemini · 2026.2",
      title: "GeoLead AI: cada lead na praça certa.",
      tagline: "Plataforma dentro do Salesforce pra vendas regionais: controla a verba das campanhas, valida o CEP do lead, roteia pra região certa, dá uma nota explicável e cobra atendimento em até 30 minutos.",
      meta: { ctx: "Desafio da Residência em Software & IA · Tema 7", role: "Squad de Dados & Métricas", time: "2026.2 · 4 squads", status: "Concluído" },
      problem: { t: "Vender em muitas cidades gera muito desperdício.", p: "Empresas com vendas em várias capitais e cidades do interior sofrem com verba aprovada de forma informal, endereços errados, leads esperando mais de 30 minutos na fila, vendedor atendendo no feeling e diretoria sem enxergar o retorno real de cada canal." },
      solution: { t: "Cinco módulos, do orçamento ao ROI.", p: "O GeoLead organiza todo o funil regional dentro do Salesforce:", items: ["Governança de campanha, com travas de orçamento e aprovação em 2 níveis", "Captura com ViaCEP, que preenche o endereço e trata cidades de CEP único", "Roteamento territorial e lead score explicável por regras, sem caixa-preta", "Cockpit do vendedor com SLA de 30 minutos", "Conversão e ROI por campanha e por região"] },
      mine: { t: "Minha parte: a base de dados e as métricas.", items: ["Fiz parte da squad de Dados & Métricas, que construiu a fundação do sistema", "Na squad, cuidamos da modelagem dos objetos personalizados, relacionamentos e record types", "Campos de fórmula e roll-ups que calculam custo, receita e ROI real de cada campanha", "Validation rules, como orçamento positivo e custo limitado a 110% do previsto"] },
      results: { t: "Um produto de mercado, feito em squads.", p: "O time se dividiu em 4 squads com convenção de commits ligada ao Jira, pra cada mudança no código apontar pro card que a pediu.", stats: [["5", "módulos entregues"], ["4", "squads trabalhando em paralelo"], ["30 min", "de SLA pro primeiro contato"]] },
      gallery: "Telas do produto"
    },
    en: {
      tag: "Porto Digital & Capgemini residency · 2026.2",
      title: "GeoLead AI: every lead in the right region.",
      tagline: "Salesforce platform for regional sales: controls campaign budgets, validates the lead's postal code, routes it to the right region, gives an explainable score and enforces a 30-minute response.",
      meta: { ctx: "Software & AI Residency challenge · Theme 7", role: "Data & Metrics squad", time: "2026.2 · 4 squads", status: "Completed" },
      problem: { t: "Selling across many cities creates a lot of waste.", p: "Companies selling across state capitals and inland cities suffer from informally approved budgets, wrong addresses, leads waiting over 30 minutes, reps going by gut feeling and leadership unable to see the real return of each channel." },
      solution: { t: "Five modules, from budget to ROI.", p: "GeoLead organizes the whole regional funnel inside Salesforce:", items: ["Campaign governance with budget locks and 2-level approval", "Capture with ViaCEP, autofilling addresses and handling single-code cities", "Territorial routing and a rule-based, explainable lead score", "Sales rep cockpit with a 30-minute SLA", "Conversion and ROI by campaign and region"] },
      mine: { t: "My part: the data foundation and metrics.", items: ["I was part of the Data & Metrics squad, which built the system's foundation", "As a squad, we modeled custom objects, relationships and record types", "Formula fields and roll-ups computing each campaign's cost, revenue and real ROI", "Validation rules, such as positive budgets and cost capped at 110% of plan"] },
      results: { t: "A market-ready product, built in squads.", p: "The team split into 4 squads with a commit convention linked to Jira, so every code change points to the card that asked for it.", stats: [["5", "modules delivered"], ["4", "squads working in parallel"], ["30 min", "first-contact SLA"]] },
      gallery: "Product screens"
    },
    shots: [
      ["img/mockups/geolead.jpg", "Painel executivo e página do lead", "Executive dashboard and lead page"],
      ["img/projetos/geolead-1.jpg", "Painel executivo de ROI e metas", "Executive ROI and goals dashboard"],
      ["img/projetos/geolead-2.jpg", "Página do lead com score e copiloto", "Lead page with score and copilot"],
      ["img/projetos/geolead-3.jpg", "Captura guiada de lead em evento", "Guided lead capture at events"]
    ]
  },

  "cade-o-dono": {
    file: "cade-o-dono.html", cover: "img/mockups/cade-o-dono.jpg", repo: "https://github.com/Fililpe/cade-o-dono", site: "https://cade-o-dono.vercel.app",
    stack: ["HTML", "CSS", "JavaScript", "Análise de dados", "Figma"],
    pt: {
      tag: "Residência Porto Digital · Prefeitura do Recife · 2026",
      title: "Cadê o Dono? Imóvel abandonado é problema de saúde.",
      tagline: "Plataforma pra mapear, vistoriar e agir sobre imóveis fechados e abandonados no Recife, unindo Saúde, Defesa Civil e Urbanismo.",
      meta: { ctx: "Desafio real da Secretaria de Saúde do Recife", role: "Pesquisa, dados, documentação e pitch", time: "2026 · residência", status: "Concluído" },
      problem: { t: "Portas fechadas que viram criadouros.", p: "Imóveis abandonados são inacessíveis pros agentes de vigilância e viram criadouros de Aedes aegypti, ratos e escorpiões, além de risco de desabamento. Cada secretaria via só um pedaço do problema." },
      solution: { t: "Um fluxo único, três perfis.", p: "A plataforma junta denúncia, vistoria e gestão:", items: ["Cidadão denuncia o imóvel", "Agente de campo registra a vistoria", "Gestor acompanha tudo num dashboard georreferenciado", "Indicadores de sucesso: menos infestação, vistorias mais rápidas, menos desabamentos"] },
      mine: { t: "Minha parte: o problema em dados e na apresentação.", items: ["Pesquisa e análise de dados sobre imóveis abandonados no Recife", "Documentação do problema, riscos e indicadores de sucesso", "Construção e apresentação do pitch"] },
      results: { t: "Tecnologia a serviço da cidade.", p: "O projeto ligou o desafio da Prefeitura aos ODS 3 (saúde) e 11 (cidades sustentáveis), unindo três secretarias num só fluxo.", stats: [["3", "perfis de usuário"], ["3", "secretarias integradas"], ["ODS 3 e 11", "alinhados"]] },
      gallery: "Telas e equipe"
    },
    en: {
      tag: "Porto Digital residency · Recife City Hall · 2026",
      title: "Cadê o Dono? Abandoned buildings are a health problem.",
      tagline: "Platform to map, inspect and act on closed and abandoned buildings in Recife, connecting Health, Civil Defense and Urban Planning.",
      meta: { ctx: "Real challenge from Recife's Health Department", role: "Research, data, documentation and pitch", time: "2026 · residency", status: "Completed" },
      problem: { t: "Closed doors that become breeding grounds.", p: "Abandoned buildings are out of reach for health agents and become breeding grounds for Aedes aegypti mosquitoes, rats and scorpions, besides collapse risks. Each department saw only part of the problem." },
      solution: { t: "One flow, three profiles.", p: "The platform connects reports, inspections and management:", items: ["Citizens report a building", "Field agents log the inspection", "Managers follow everything on a geo-referenced dashboard", "Success metrics: less infestation, faster inspections, fewer collapses"] },
      mine: { t: "My part: the problem in data and on stage.", items: ["Research and data analysis on abandoned buildings in Recife", "Documented the problem, risks and success metrics", "Built and presented the pitch"] },
      results: { t: "Technology serving the city.", p: "The project linked the City Hall challenge to SDG 3 (health) and SDG 11 (sustainable cities).", stats: [["3", "user profiles"], ["3", "departments connected"], ["SDG 3 & 11", "aligned"]] },
      gallery: "The team"
    },
    shots: [
      ["img/mockups/cade-o-dono.jpg", "Painel do gestor e app do cidadão e do agente", "Manager dashboard and citizen and agent apps"],
      ["img/casos/cdo-gestor-dash.jpg", "Gestor · matriz de prioridade", "Manager · priority matrix"],
      ["img/casos/cdo-gestor-mapa.jpg", "Gestor · mapa de imóveis", "Manager · building map"],
      ["img/casos/cdo-gestor-detalhe.jpg", "Gestor · detalhe do imóvel e protocolo de ação", "Manager · building detail and action protocol"],
      ["img/casos/cdo-morador-home.jpg", "Cidadão · início", "Citizen · home"],
      ["img/casos/cdo-morador-denuncia.jpg", "Cidadão · nova denúncia", "Citizen · new report"],
      ["img/casos/cdo-agente-vistoria.jpg", "Agente · formulário de vistoria offline", "Agent · offline inspection form"],
      ["img/projetos/cade-o-dono-1.jpg", "Equipe na CESAR School", "Team at CESAR School"],
      ["img/projetos/cade-o-dono-2.jpg", "Equipe do Cadê o Dono", "The Cadê o Dono team"],
      ["img/projetos/cade-o-dono-3.jpg", "Identidade visual", "Visual identity"]
    ]
  },

  "azul-crm": {
    file: "azul_crm.py", cover: "img/mockups/azul.jpg", repo: "https://github.com/nathalialimaa/azul-crm", site: "https://azul-crm-intelligence.onrender.com", light: true,
    stack: ["Python", "FastAPI", "Streamlit", "Gemini", "SQLite", "Dados ANAC"],
    pt: {
      tag: "Hackathon Avanade · 2026",
      title: "Azul CRM: saber quem vai embora antes de ir.",
      tagline: "Plataforma de inteligência de relacionamento que encontra clientes de alto valor, mostra sinais de evasão e sugere a próxima ação de retenção.",
      meta: { ctx: "Hackathon Avanade, desafio de CRM pra aviação", role: "Dados, personas e auditoria de viés", time: "2026 · Time 55, com Nathalia Lima e Luan Ventura", status: "Concluído · online" },
      problem: { t: "Clientes valiosos somem sem aviso.", p: "Companhias aéreas têm muitos dados de viagem, mas é difícil transformar isso em ação: quem vale mais, quem está pra sair e o que fazer agora." },
      solution: { t: "Do dado público à próxima ação.", p: "Usamos dados públicos da ANAC com uma carteira de clientes sintéticos:", items: ["Segmentação e valor do cliente ao longo do tempo (CLV)", "Score de risco de evasão e fila de prioridades", "Assistente com IA (Gemini) que sugere ações de retenção", "Análise de sentimento e auditoria de viés", "Versão web responsiva e ambiente analítico em Streamlit"] },
      mine: { t: "Minha parte: dos dados brutos à decisão.", items: ["Montei o pipeline com os dados públicos da ANAC, em camadas, e calibrei os clientes sintéticos com a demanda e os atrasos reais dos voos", "Calculei quanto cada cliente vale nos próximos 12 meses, pra priorizar quem mais importa manter", "Agrupei os clientes pelo comportamento, sem usar aeroporto, canal ou categoria de fidelidade", "Fiz a auditoria de viés e o checklist que exige consentimento antes de aprovar uma ação"] },
      results: { t: "Um produto no ar, feito em equipe.", p: "A plataforma está publicada e tem testes de domínio, integração e segurança. O uso da IA tem limite diário e cache, pra não gastar à toa.", stats: [["8", "áreas na interface"], ["4", "personas de clientes"], ["100%", "dados de clientes sintéticos"]] },
      gallery: "Telas"
    },
    en: {
      tag: "Avanade Hackathon · 2026",
      title: "Azul CRM: knowing who'll leave before they do.",
      tagline: "Relationship intelligence platform that finds high-value customers, flags churn signals and suggests the next retention action.",
      meta: { ctx: "Avanade Hackathon, CRM challenge for aviation", role: "Data, personas and bias audit", time: "2026 · Team 55, with Nathalia Lima and Luan Ventura", status: "Completed · live" },
      problem: { t: "Valuable customers vanish without warning.", p: "Airlines have lots of travel data, but turning it into action is hard: who's most valuable, who's about to leave and what to do now." },
      solution: { t: "From public data to the next action.", p: "We used public ANAC data with a synthetic customer base:", items: ["Segmentation and customer lifetime value (CLV)", "Churn risk score and priority queue", "AI assistant (Gemini) suggesting retention actions", "Sentiment analysis and bias audit", "Responsive web version plus a Streamlit analytics environment"] },
      mine: { t: "My part: from raw data to decision.", items: ["Built the layered pipeline for ANAC public data and calibrated the synthetic customers with real flight demand and delays", "Estimated each customer's value over the next 12 months, to prioritise who matters most to keep", "Grouped customers by behaviour, without using airport, channel or loyalty tier", "Built the bias audit and the checklist that requires consent before an action is approved"] },
      results: { t: "A live product, built as a team.", p: "The platform is published and has domain, integration and security tests. AI usage has a daily cap and cache, so nothing is wasted.", stats: [["8", "areas in the interface"], ["4", "customer personas"], ["100%", "synthetic customer data"]] },
      gallery: "Screens"
    },
    shots: [
      ["img/mockups/azul.jpg", "Desktop, tablet e celular", "Desktop, tablet and phone"],
      ["img/projetos/azul-crm-1.jpg", "Visão geral no desktop", "Desktop overview"],
      ["img/casos/azul-tablet.jpg", "Versão tablet", "Tablet version"],
      ["img/casos/azul-mobile.jpg", "Versão celular", "Phone version"]
    ]
  },

  "dai": {
    file: "dai-saude.fig", cover: "img/projetos/dai-1.jpg", repo: "https://github.com/wqiluc/Ideathon_Rfec_2026_2_MVP-DAI", site: "https://sniff-cherry-93985591.figma.site/", light: true,
    stack: ["Figma", "WCAG 2.2", "IA", "QR Code", "B2G"],
    pt: {
      tag: "Ideathon RFEC 2026.2 · Acessibilidade · Recife",
      title: "DAI: quando a pessoa não consegue explicar, a ficha explica.",
      tagline: "Ficha médica figital (física + digital) num QR Code na carteirinha, pensada pra pessoas com deficiência visual em emergências.",
      meta: { ctx: "Como a IA pode promover acessibilidade no mundo digital?", role: "Concorrentes e fluxo acessível", time: "Agosto de 2026 · equipe Titãs Tech", status: "Concluído" },
      problem: { t: "Em emergência, quem não enxerga bem também tem dificuldade de se explicar.", p: "São 6,5 milhões de brasileiros com deficiência visual (IBGE) e o Recife é a 9ª capital com mais pessoas com deficiência: 182 mil. Na hora do socorro, falta informação rápida." },
      solution: { t: "Uma ficha, três camadas de acesso.", p: "A pessoa preenche uma vez e a ficha vira um QR Code impresso no cartão que ela já carrega:", items: ["QR Code de emergência com a ficha básica, sem senha", "Acesso controlado: o profissional confirma o CPF pra ver dados sensíveis, com registro auditável", "IA que lê a ficha em voz alta, priorizando o mais importante", "Gratuito pra população, pago por prefeituras (B2G)"] },
      mine: { t: "Minha parte: concorrentes e acessibilidade.", items: ["Análise de concorrentes: Be My Eyes, MedicAlert, Pulseiras SOS, MyID e DogTagClan", "Definição do fluxo de telas usando critérios da WCAG 2.2: contraste, tamanho de alvo, foco visível e leitor de tela", "Desenho das camadas de acesso (ficha básica, ficha completa e órgão público)"] },
      results: { t: "Socorro mais rápido, menos erro.", p: "O protótipo navegável mostra do cadastro até o desbloqueio auditado do prontuário completo.", stats: [["182 mil", "pessoas com deficiência no Recife"], ["3", "camadas de acesso"], ["6", "telas no protótipo"]] },
      gallery: "Fluxo de telas"
    },
    en: {
      tag: "RFEC Ideathon 2026.2 · Accessibility · Recife",
      title: "DAI: when someone can't explain, the record does.",
      tagline: "A 'phygital' medical record in a QR Code on the card people already carry, designed for visually impaired people in emergencies.",
      meta: { ctx: "How can AI promote accessibility in the digital world?", role: "Competitors and accessible flow", time: "August 2026 · team Titãs Tech", status: "Completed" },
      problem: { t: "In an emergency, people who can't see well also struggle to explain themselves.", p: "6.5 million Brazilians have visual impairments (IBGE) and Recife is the 9th capital with the most people with disabilities: 182 thousand. When help arrives, quick information is missing." },
      solution: { t: "One record, three access layers.", p: "People fill it in once and it becomes a QR Code printed on their card:", items: ["Emergency QR Code with the basic record, no password", "Controlled access: professionals confirm their ID to see sensitive data, with an audit log", "AI that reads the record aloud, prioritizing what matters", "Free for citizens, paid by city halls (B2G)"] },
      mine: { t: "My part: competitors and accessibility.", items: ["Competitor analysis: Be My Eyes, MedicAlert, SOS bracelets, MyID and DogTagClan", "Defined the screen flow using WCAG 2.2 criteria: contrast, target size, visible focus and screen readers", "Designed the access layers (basic record, full record and public agencies)"] },
      results: { t: "Faster help, fewer errors.", p: "The clickable prototype goes from sign-up to the audited unlock of the full medical record.", stats: [["182k", "people with disabilities in Recife"], ["3", "access layers"], ["6", "prototype screens"]] },
      gallery: "Screen flow"
    },
    shots: [
      ["img/projetos/dai-1.jpg", "Fluxo de cadastro", "Sign-up flow"],
      ["img/projetos/dai-2.jpg", "Tela inicial", "Home screen"],
      ["img/casos/dai-paciente.jpg", "O que o socorrista vê ao ler o QR", "What responders see after scanning"],
      ["img/casos/dai-verificacao.jpg", "Verificação do profissional", "Professional verification"],
      ["img/casos/dai-ficha-completa.jpg", "Ficha completa liberada", "Full record unlocked"],
      ["img/eventos/ideathon-dai.jpg", "Equipe Titãs Tech", "Team Titãs Tech"]
    ]
  },

  "localizacao": {
    file: "localizacao.md", cover: "img/mockups/localizacao.jpg", repo: "https://github.com/i-barbosa/LocalizAcao", site: "https://i-barbosa.github.io/trajeto-seguro-wifi/",
    stack: ["Pesquisa de campo", "Google Forms", "Figma Make", "Dashboard", "B2G", "LGPD"],
    pt: {
      tag: "Hackathon Recriando a Cidade · Prefeitura do Recife / Emprel · 2026",
      title: "LocalizAção: transformar medo em dado.",
      tagline: "Plataforma que coleta relatos geolocalizados de insegurança no trajeto de estudantes e entrega um painel público pra cidade decidir onde investir em iluminação, policiamento e transporte.",
      meta: { ctx: "Trilha Segurança · Desafio #5", role: "Pesquisa de campo, negócio e pitch", time: "19 de setembro de 2026 · equipe de 9", status: "Concluído · protótipo no ar" },
      problem: { t: "A insegurança no trajeto muda a vida de quem estuda.", p: "Não é só estatística de crime: é gente trocando de curso, largando matéria noturna e mudando de rota. Ouvimos estudantes da Região Metropolitana do Recife e os relatos foram de assalto, assédio em ônibus lotado e postes apagados." },
      solution: { t: "Coletar, somar e mostrar onde agir.", p: "Como garantir segurança e autonomia no deslocamento noturno dos estudantes da RMR?", items: ["Formulário curto (cerca de 1 minuto) com localização opcional, em dois canais: tela de Wi-Fi público \"Trajeto Seguro\" e link oficial por SMS ou WhatsApp", "Painel com 5 abas: geral, por gênero, por turno, demandas e depoimentos, atualizado ao vivo", "Mapa de risco da RMR e ranking dos bairros mais citados", "Modelo B2G, com requisitos de LGPD mapeados pra uma versão de produção"] },
      mine: { t: "Minha parte: ouvir, comparar e contar.", items: ["Pesquisa de campo com estudantes, que chegou a 83 respostas", "Análise de concorrentes e do modelo de negócio B2G", "Montagem dos slides e do pitch pra banca"] },
      results: { t: "O que a pesquisa revelou.", p: "Um achado surpreendeu: o turno da manhã apareceu como o mais inseguro, contrariando a ideia de que só a noite é perigosa. Dois respondentes, sem combinar, citaram o mesmo trecho escuro entre o Recife Antigo e as Graças.", stats: [["83", "pessoas ouvidas"], ["81%", "não se sentem seguras no trajeto"], ["21%", "já foram assaltadas ou ameaçadas"], ["25%", "mudaram de rota ou horário"]] },
      gallery: "Painel, pesquisa e pitch"
    },
    en: {
      tag: "Recriando a Cidade Hackathon · Recife City Hall / Emprel · 2026",
      title: "LocalizAção: turning fear into data.",
      tagline: "Platform that collects geo-located reports of insecurity on students' commutes and delivers a public dashboard so the city can decide where to invest in lighting, policing and transit.",
      meta: { ctx: "Safety track · Challenge #5", role: "Field research, business and pitch", time: "September 19, 2026 · team of 9", status: "Completed · prototype live" },
      problem: { t: "Commute insecurity changes students' lives.", p: "It's not just crime statistics: people switch programs, drop evening classes and change routes. We listened to students in Greater Recife and heard about robberies, harassment on crowded buses and dark streets." },
      solution: { t: "Collect, aggregate and show where to act.", p: "How can we make students' night commutes in Greater Recife safe and autonomous?", items: ["Short form (about 1 minute) with optional location, on two channels: a public \"Trajeto Seguro\" Wi-Fi screen and an official SMS or WhatsApp link", "Dashboard with 5 tabs: overview, gender, shift, demands and testimonials, updated live", "Risk map of Greater Recife and a ranking of the most cited neighborhoods", "B2G model, with privacy (LGPD) requirements mapped for production"] },
      mine: { t: "My part: listening, comparing and telling the story.", items: ["Field research with students, reaching 83 answers", "Competitor analysis and the B2G business model", "Built the slides and the pitch for the judges"] },
      results: { t: "What the survey revealed.", p: "One finding surprised us: the morning shift came out as the least safe, against the idea that only nights are dangerous. Two respondents, independently, named the same dark stretch between Recife Antigo and Graças.", stats: [["83", "people surveyed"], ["81%", "don't feel safe on the way"], ["21%", "have been robbed or threatened"], ["25%", "changed route or schedule"]] },
      gallery: "Dashboard, research and pitch"
    },
    shots: [
      ["img/mockups/localizacao.jpg", "Painel LocalizAção", "LocalizAção dashboard"],
      ["img/casos/loc-mapa.jpg", "Mapa de risco da RMR", "Greater Recife risk map"],
      ["img/casos/loc-bairros.jpg", "Bairros mais citados", "Most cited neighborhoods"],
      ["img/casos/loc-dados.jpg", "Dados da pesquisa", "Survey data"],
      ["img/casos/loc-solucao.jpg", "A solução", "The solution"],
      ["img/casos/loc-fluxo.jpg", "Fluxo dos dados", "Data flow"],
      ["img/projetos/localizacao-1.jpg", "A equipe", "The team"]
    ]
  }
};
window.CASOS_ORDEM = ["ai-safety", "gags", "geolead", "cade-o-dono", "azul-crm", "dai", "localizacao"];
