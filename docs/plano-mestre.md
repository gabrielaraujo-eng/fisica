# Plano Mestre — Plataforma Científica de Física

**Versão:** 0.1 — plano inicial baseado no briefing recebido  
**Status:** Planejamento  
**Princípio central:** construir progressivamente uma obra digital de referência, com rigor científico, profundidade histórica, matemática explicada, experimentação interativa e identidade visual própria.

## 1. Visão do produto

A plataforma será uma combinação de enciclopédia científica, museu digital, biblioteca de conhecimento, linha do tempo histórica, mapa de relações, laboratório virtual, ambiente de aprendizagem e portal de exploração da Física.

O visitante poderá entrar por diferentes portas — período histórico, área, cientista, teoria, equação, experimento, aplicação ou questão em aberto — e navegar por conexões justificadas entre os conteúdos. A plataforma não será organizada apenas como sequência linear de aulas nem como uma coleção de fórmulas isoladas.

## 2. Público e níveis de profundidade

Atender curiosos, estudantes do ensino básico e vestibular, universitários, professores, entusiastas, interessados em matemática e pessoas que desejam aprofundamento especializado.

Cada conteúdo deverá oferecer, quando pertinente, camadas de leitura:

1. Introdução intuitiva.
2. Explicação conceitual.
3. Desenvolvimento matemático.
4. Tratamento avançado.
5. Referências e leituras complementares.

A acessibilidade da linguagem não poderá resultar em simplificação cientificamente incorreta.

## 3. Pilares funcionais

1. **Enciclopédia interligada:** conceitos, teorias, descobertas, cientistas, equações, experimentos e aplicações.
2. **História da Física:** das origens do pensamento natural às pesquisas contemporâneas, sem cronologias artificiais ou precisão inventada.
3. **Linha do tempo explorável:** períodos, séculos, décadas, eventos, publicações, experimentos e desenvolvimentos simultâneos.
4. **Mapa de conexões:** relações de influência, desenvolvimento, confirmação experimental, previsão, revisão, aplicação, fundamentação matemática e relação conceitual.
5. **Biblioteca de equações:** fórmula, significado físico, variáveis, unidades, hipóteses, validade, limitações, derivação quando aplicável e relações.
6. **Laboratórios virtuais:** simulações baseadas em modelos identificáveis, com controles, dados, gráficos, equações e limitações explícitas.
7. **Aplicações:** conexão entre ciência fundamental, engenharia, medicina, energia, computação, materiais, espaço e tecnologia.
8. **Fronteiras do conhecimento:** separar conhecimento estabelecido, observação, previsão, hipótese, investigação em curso e questão aberta.
9. **Busca e exploração:** resultados categorizados, filtros, sugestões, relações semânticas e navegação contextual.
10. **Trilhas de aprendizagem:** percursos históricos, por área, por cientista, por descoberta e por pré-requisitos matemáticos.

## 4. Arquitetura científica inicial

### 4.1 Grandes períodos

- Origens e pensamento natural.
- Física medieval e contribuições de diferentes tradições científicas.
- Revolução Científica.
- Desenvolvimento da Física Clássica.
- Física Moderna, usando aproximadamente 1900 como marco didático não absoluto.
- Física Contemporânea, apresentada como continuidade com sobreposição histórica.
- Problemas ainda não resolvidos.

### 4.2 Áreas de primeira ordem

Mecânica clássica; mecânica dos fluidos; termodinâmica e física estatística; eletromagnetismo; óptica; ondulatória e acústica; relatividade; mecânica quântica; física atômica e molecular; física nuclear; física de partículas; matéria condensada; astrofísica e cosmologia; plasmas; física computacional; física matemática; física experimental e aplicada; física médica; geofísica; biofísica; física ambiental; materiais; superfícies; baixas temperaturas; altas energias; sistemas complexos; física não linear; polímeros; partículas astrofísicas; física espacial; metrologia e instrumentação.

A taxonomia deverá ser extensível e registrar relações entre áreas, subáreas, conceitos e ferramentas matemáticas.

## 5. Modelo de dados conceitual

Entidades mínimas:

- `Scientist` — identidade, contexto, trajetória, contribuições, colaborações e referências.
- `HistoricalEvent` — data ou intervalo, tipo de evento, local, participantes e fontes.
- `Discovery` — descoberta, contexto, envolvidos, evidências, consequências e conexões.
- `Theory` — fundamentos, postulados, formulação, evidências, limites e desenvolvimentos.
- `Equation` — formulação, variáveis, unidades, hipóteses, validade, derivação e relações.
- `Experiment` — objetivo, método, resultado, interpretação, importância e simulação associada.
- `Concept` — definição, níveis de explicação, exemplos, pré-requisitos e referências.
- `Area` — hierarquia, descritores e relações.
- `Application` — princípio físico, tecnologia, limitações e impacto.
- `Source` — autor, título, ano, tipo, DOI/URL, data de acesso e confiabilidade.
- `Connection` — origem, destino, tipo de relação, descrição, período, fonte e estado de verificação.

Todo registro deve ter identificador único, status editorial, data da última revisão e rastreabilidade das fontes. Relações não devem ser criadas apenas para preencher o grafo.

## 6. Política de confiabilidade científica

Priorizar artigos originais, livros universitários reconhecidos, instituições científicas, universidades, sociedades, arquivos históricos, museus, documentos originais e bases confiáveis.

Regras editoriais:

- Nunca inventar referências, DOI, datas, pesquisadores ou relações históricas.
- Diferenciar fonte primária de fonte secundária.
- Distinguir descoberta, formulação, desenvolvimento, demonstração experimental, aperfeiçoamento e divulgação.
- Indicar limitações, aproximações e condições de validade.
- Sinalizar divergências historiográficas e científicas.
- Não apresentar hipótese ou especulação como fato estabelecido.
- Registrar data da última revisão.
- Usar estados: `Rascunho`, `Em pesquisa`, `Em revisão científica`, `Verificado`, `Publicado`, `Necessita atualização`.
- Não declarar validação acadêmica sem revisão humana efetivamente realizada.

## 7. Direção de produto e design

A experiência deve transmitir conhecimento, precisão, profundidade, descoberta, ciência, tecnologia, elegância e credibilidade. A linguagem visual será própria, inspirada conceitualmente em museus digitais, publicações científicas, observatórios, bibliotecas e visualizações de dados, sem copiar interfaces existentes.

Princípios:

- Página inicial com personalidade, não uma grade genérica de cards.
- Tipografia editorial e suporte matemático adequado.
- Hierarquia clara, contraste, espaçamento e ícones consistentes.
- Diagramas, gráficos, ilustrações e imagens com função científica ou editorial.
- Animações e 3D apenas quando contribuírem para entendimento ou exploração.
- Navegação por menu, breadcrumbs, busca, filtros, índices, relações e histórico.
- Experiência específica para computador, tablet e celular.
- Navegação por teclado, leitores de tela, texto alternativo, legendas, redução de movimento e controles acessíveis.

## 8. Fundação técnica a avaliar

A escolha de stack deve vir depois dos requisitos de conteúdo e interação. A avaliação deverá considerar HTML, CSS, JavaScript/TypeScript, framework moderno quando justificado, biblioteca de grafos, biblioteca de gráficos, Three.js para 3D quando necessário, KaTeX/MathJax e ferramentas de visualização científica.

A implementação inicial será feita com **HTML, CSS e JavaScript**, sem TypeScript. Bibliotecas externas só serão adicionadas quando resolverem uma necessidade concreta, como renderização matemática, gráficos, mapas de relações ou simulações.

A arquitetura deve separar interface, design system, navegação, dados, conteúdo, busca, referências, visualizações, simulações e administração editorial. Não concentrar a aplicação em um arquivo nem misturar dados científicos diretamente nos componentes visuais.

O repositório oficial do código será mantido no **GitHub**, com versionamento, histórico de decisões e fluxo de desenvolvimento organizado. A publicação web terá como destino preferencial o **GitHub Pages**, priorizando uma arquitetura estática e sustentável. Toda necessidade de backend deverá vir acompanhada de justificativa, impacto, alternativas e custo operacional, sem presumir sua existência.

## 9. Fases de execução

### Fase 1 — Pesquisa e planejamento científico

Mapear períodos, áreas, conceitos, teorias, equações, cientistas, experimentos, aplicações, conexões, questões contemporâneas, fontes e lacunas. **Saída:** arquitetura científica documentada.

### Fase 2 — Arquitetura da informação

Definir taxonomia, identificadores, metadados, modelos de conteúdo, navegação, relações, busca e organização da biblioteca. **Saída:** especificação de informação e dados.

### Fase 3 — Identidade visual e prototipação

Definir nome provisório, marca, paleta, tipografia, design system, componentes, página inicial e páginas internas. **Saída:** protótipos consistentes das principais telas.

### Fase 4 — Fundação técnica

Implementar estrutura de código, dados, navegação, busca, componentes, responsividade, referências e estrutura editorial. **Saída:** fundação funcional e extensível.

### Fase 5 — Módulos centrais

Construir linha do tempo, enciclopédia, cientistas, teorias, equações, mapa de conexões, experimentos, aplicações e fronteiras do conhecimento. **Saída:** primeiro produto navegável com módulos reais.

### Fase 6 — Conteúdo referenciado

Preencher os módulos com conteúdo real, profundo, revisado e referenciado. Priorizar poucos conjuntos excelentes em vez de centenas de páginas vazias. **Saída:** núcleo editorial publicável.

### Fase 7 — Simulações

Desenvolver laboratórios progressivamente e validar os modelos físicos e matemáticos. **Saída:** experimentos interativos com limitações documentadas.

### Fase 8 — Testes e publicação

Testar navegação, busca, relações, timeline, matemática, simulações, responsividade, acessibilidade, desempenho, compatibilidade de hospedagem, dados, links e fontes. **Saída:** versão candidata com checklist de aceite.

### Fase 9 — Expansão contínua

Estabelecer fluxo de novas fontes, pesquisas, conteúdos, experimentos e conexões sem quebrar o acervo existente. **Saída:** processo sustentável de evolução.

## 10. Primeiro recorte recomendado

Para provar a qualidade sem fingir que toda a Física está pronta, o primeiro recorte deve ser um núcleo coerente de **eletromagnetismo e suas conexões**:

- Contexto histórico de Coulomb, Gauss, Ampère, Faraday, Maxwell e Hertz.
- Conceitos de carga, campo, potencial, corrente, magnetismo e indução.
- Equações de Maxwell com significado, hipóteses e relações.
- Linha do tempo do desenvolvimento do eletromagnetismo.
- Grafo de conexões entre pessoas, experimentos, equações, teorias e aplicações.
- Simulações iniciais de campo, indução e ondas eletromagnéticas.
- Aplicações em rádio, telecomunicações e tecnologia.

Esse recorte exercita história, conteúdo, matemática, relações, visualização, simulação, busca e design, mantendo o escopo controlável.

## 11. Critérios de aceite

### Ciência e conteúdo

Conteúdos contextualizados, fontes verificáveis, datas qualificadas, relações justificadas, equações corretas, limitações explicadas e hipóteses separadas de resultados estabelecidos.

### Design

Identidade consistente e própria, navegação clara, tipografia adequada, páginas bem compostas, informação encontrável e animações úteis; ausência de aparência de template genérico.

### Funcionalidade

Busca relevante, filtros operantes, conexões corretas, linha do tempo explorável, equações renderizadas, simulações responsivas, ausência de botões sem ação e ausência de caminhos quebrados.

### Engenharia

Código modular, dados estruturados, crescimento sustentável, carregamento eficiente, experiência móvel, publicação fora do ambiente de desenvolvimento e proteção de credenciais.

## 12. Registro de decisões e pendências

Decisões que podem ser tomadas por critério profissional devem avançar sem perguntas desnecessárias. Preferências do solicitante devem ser apresentadas como alternativas com consequências.

Pendências iniciais a decidir na próxima etapa:

1. Nome provisório da plataforma.
2. Escopo exato do primeiro protótipo navegável.
3. Profundidade matemática do núcleo inicial.
4. Necessidade de backend além do GitHub Pages.
5. Política de revisão humana e periodicidade de atualização.
6. Biblioteca de visualização de grafos e timeline.
7. Tratamento de imagens, licenças e produção de diagramas originais.

## 13. Próximas ações

1. Transformar o briefing em taxonomia científica versionada.
2. Definir o esquema inicial das entidades e conexões.
3. Detalhar o recorte de eletromagnetismo como piloto.
4. Criar a matriz de fontes prioritárias e critérios de verificação.
5. Especificar as jornadas principais do visitante.
6. Criar wireframes da página inicial e de uma página de equação.
7. Comparar alternativas técnicas com base nos requisitos reais.
8. Registrar cada decisão em `08_Operacao/decisoes.md`.

## 14. Regra de execução

O projeto deve avançar por etapas, mantendo documentação do que foi concluído, do que está pendente e do que precisa ser revisado. Não afirmar que algo foi pesquisado, testado, validado, implementado ou publicado sem evidência registrada.
