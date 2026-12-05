# Auditoria de reconstrução — Plataforma Científica

**Data:** 5 de dezembro de 2026  
**Repositório auditado:** `gabrielaraujo-eng/fisica`  
**Escopo:** primeira rodada de elevação do projeto para uma plataforma científica de alto nível.

## 1. Estado atual

O repositório possui uma base estática funcional, documentação do briefing, plano mestre, decisões operacionais e seis conjuntos JSON do piloto de eletromagnetismo. A aplicação abre no servidor local, possui navegação por hash, catálogo, timeline, um SVG de relações, busca simples e uma simulação de campo elétrico em canvas.

O estado real, porém, é de **fundação e prova de arquitetura**, não de enciclopédia completa. A primeira versão não deve ser apresentada como plataforma concluída nem como história da Física catalogada.

## 2. O que pode ser preservado

A separação inicial entre `docs/`, `data/`, `src/` e `public/` é uma boa direção. O briefing original e os documentos do Drive devem permanecer versionados para rastreabilidade. O uso de IDs estáveis, `sourceIds`, estados editoriais e registros de conexões deve ser preservado. A decisão de manter a hospedagem estática sem backend também é adequada para o estágio atual.

## 3. Problemas técnicos encontrados

A primeira aplicação concentra grande parte da renderização em `src/app.js`, o que dificulta a evolução de módulos e aumenta o risco de regressões. O catálogo usa um conjunto mínimo de entidades e não possui modelos próprios para áreas, conceitos, teorias, descobertas, aplicações, instituições ou questões em aberto. A rota é simulada por hash, sem uma camada de roteamento documentada. O grafo é uma composição SVG fixa, sem seleção, zoom, arraste, filtro ou carregamento progressivo. A busca funciona apenas sobre um subconjunto textual e não tem indexação por termos relacionados.

A aplicação precisa ser testada no subcaminho `/fisica/`, não somente na raiz local. A publicação por GitHub Actions está preparada, mas a habilitação administrativa do Pages depende das permissões da conta/repositório.

## 4. Problemas de conteúdo

O piloto possui dois registros de equação, dois experimentos, cinco eventos e quatro cientistas. Isso é suficiente para provar o modelo, mas insuficiente para chamar os módulos de biblioteca, história, catálogo ou laboratório. O registro das equações de Maxwell está explicitamente incompleto e exige revisão matemática. As páginas exibem resumos genéricos em vez de campos científicos específicos, como hipóteses, validade, variáveis, unidades, interpretação e limitações.

## 5. Problemas visuais e de experiência

A primeira identidade editorial é consistente, mas ainda se comporta como uma landing page com módulos anexados. A home precisa comunicar a dimensão do acervo e oferecer exploração real por áreas, períodos e tipos de conteúdo. Módulos diferentes precisam de composições próprias: timeline deve priorizar escala temporal, equações devem priorizar leitura matemática, grafo deve priorizar relações e o laboratório deve priorizar controle e interpretação.

## 6. Reconstrução aprovada

A nova rodada deve manter o núcleo de eletromagnetismo como primeiro conjunto profundo, mas criar desde já modelos para toda a Física. A arquitetura passa a considerar: áreas, subáreas, conceitos, leis, princípios, teorias, descobertas, eventos, cientistas, equações, experimentos, aplicações, instituições, instrumentos, fontes, conexões e questões em aberto.

A interface deverá ser modular, acessível e responsiva. Dados científicos permanecem fora dos componentes. O catálogo precisa suportar busca por título, resumo, tipo, área, período e termos relacionados. A timeline deve tratar data como dado qualificado. O mapa deve expor justificativa e tipo de relação. Cada laboratório deve declarar modelo, parâmetros, unidades, resultados e limitações.

## 7. Ordem de implementação

1. Atualizar os modelos de dados e criar uma taxonomia geral de áreas.
2. Corrigir a entidade Equação, começando pelas quatro equações de Maxwell com ressalva histórica.
3. Reorganizar a shell visual e a home para funcionar como atlas, não como vitrine.
4. Separar módulos de catálogo, timeline, rede, equações, cientistas e laboratório.
5. Criar páginas internas com campos próprios por entidade.
6. Ampliar o piloto com conteúdo verificável e fontes já selecionadas.
7. Testar produção no caminho `/fisica/`, acessibilidade, links, dados e controles.
8. Registrar no Drive cada decisão e lacuna antes de marcar qualquer conteúdo como verificado.

## 8. Critério de honestidade

A nova versão será considerada uma **fundação elevada e um primeiro módulo profundo**, não uma enciclopédia integral. O projeto só deve declarar avanço de módulo quando houver conteúdo suficiente, relações navegáveis, fontes visíveis, interação funcional e limitações documentadas.

## 9. Correção aplicada após a auditoria — fonte única de dados

Foi identificada uma duplicação entre `data/*.json` e `src/content.js`. Essa duplicação criava risco de divergência, dificultava revisão e contrariava a separação entre conteúdo e interface. A correção aplicada substituiu o conteúdo embutido por um loader assíncrono: `src/content.js` agora lê exclusivamente os sete JSON canônicos em `data/`, enquanto `src/app.js` aguarda `loadContent()` antes de renderizar.

A solução mantém a compatibilidade com hospedagem estática porque usa `fetch()` e URLs relativas derivadas do próprio módulo. Os JSON foram validados por parsing e o JavaScript foi validado com `node --check`. A modularização completa de `app.js` continua como próximo trabalho estrutural.
