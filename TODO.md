# Entregas e evolução da Plataforma Científica

## Reconstrução elevada — concluído nesta rodada

- [x] Auditar a primeira versão e registrar limites técnicos, científicos e visuais em `docs/auditoria-reconstrucao.md`.
- [x] Preservar briefing, plano, decisões, fontes e modelo de dados no repositório.
- [x] Criar taxonomia executável para áreas de toda a Física em `data/areas.json`.
- [x] Corrigir o registro das equações de Maxwell com as quatro expressões modernas, variáveis, hipóteses, validade e limitações explícitas.
- [x] Acrescentar o documento de direção elevada em `docs/reconstrucao-elevada.md`.
- [x] Ampliar a navegação com o catálogo geral de áreas e aprofundar a página de equações.

## Núcleo editorial do eletromagnetismo — em evolução

- [x] Remover a duplicação de dados: `data/*.json` é a fonte canônica e `src/content.js` apenas carrega os arquivos em runtime.
- [ ] Extrair busca, timeline, grafo, catálogo e laboratório para módulos independentes em `src/modules/`.
- [ ] Expandir o conjunto de conceitos, teorias, descobertas, aplicações e instrumentos do eletromagnetismo.
- [ ] Aprofundar a página de Maxwell com contexto histórico, distinção entre formulação histórica e forma moderna, derivação orientada, conexões e referências.
- [ ] Tornar o grafo interativo com seleção de nós, filtros por relação, destaque de caminhos e painel de detalhes.
- [ ] Transformar a timeline em escala navegável por século, década, ano e tipo de acontecimento.
- [ ] Adicionar gráficos e resultados numéricos aos laboratórios, sempre com modelo e limitações documentados.

## Plataforma inteira — expansão progressiva

- [ ] Criar modelos de dados para conceitos, teorias, descobertas, aplicações, instituições, instrumentos e questões em aberto.
- [ ] Ampliar a história para diferentes civilizações, períodos e tradições científicas com fontes adequadas.
- [ ] Desenvolver bibliotecas de equações das grandes áreas sem fórmulas isoladas ou páginas vazias.
- [ ] Implementar carregamento progressivo e indexação quando o volume do acervo exigir.
- [ ] Estabelecer revisão humana e workflow editorial antes de estados `verificado` e `publicado`.
- [ ] Validar produção em `/fisica/`, mobile, acessibilidade, desempenho, links e integridade dos dados.
- [ ] Manter qualquer transformação futura de dados como geração explícita e reproduzível, sem cópia concorrente versionada.
