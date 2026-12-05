# Reconstrução elevada — Plataforma Científica

## Direção

A plataforma não será reduzida a um portal de eletromagnetismo. A Física inteira é o objeto central: história, áreas, conceitos, teorias, leis, equações, experimentos, aplicações, instituições e fronteiras do conhecimento. O eletromagnetismo é o primeiro conjunto profundo porque exercita relações históricas, matemática, experimentos, tecnologia e visualização.

## Arquitetura de conteúdo

A unidade mínima é um registro com ID estável, tipo, título, resumo, estado editorial, revisão, fontes e relações. O catálogo geral começa em `data/areas.json` e será expandido com `concepts`, `theories`, `discoveries`, `applications`, `institutions` e `open-questions`. Relações não são decoração: cada conexão precisa indicar tipo, descrição, fonte e estado de verificação.

## Arquitetura técnica

A hospedagem continua estática e compatível com GitHub Pages. A aplicação usa JavaScript modular e dados versionados fora da interface. O crescimento previsto exige dividir renderização, navegação, busca, timeline, grafo, conteúdo e simulações em módulos separados. O próximo passo técnico é extrair os módulos hoje reunidos em `src/app.js` para `src/modules/`, mantendo uma shell comum e páginas específicas por entidade.

Não há backend nesta fase. Busca local, filtros, visualizações e simulações funcionam no cliente. Indexação em larga escala, workflow editorial colaborativo e autenticação são necessidades futuras; quando chegarem, deverão ser justificadas e não presumidas.

## Direção visual

A linguagem combina observatório, biblioteca científica, instrumento de medição e publicação editorial. A home deve comunicar dimensão sem virar painel de cards. A timeline deve priorizar escala temporal; equações, leitura e hipóteses; rede, relações e evidências; laboratório, controles, unidades, resultados e limitações. Contraste, teclado, telas menores e redução de movimento fazem parte do sistema, não são acabamento posterior.

## Primeira entrega desta rodada

A primeira entrega elevada deve conter auditoria registrada, taxonomia geral, catálogo de áreas, equações de Maxwell completas na forma moderna com ressalva histórica, páginas internas com metadados, busca sobre dados reais, timeline qualificada, mapa navegável e laboratório documentado. O volume deve permanecer verificável; não serão criadas páginas vazias apenas para simular escala.

## Estado honesto

A plataforma está em reconstrução. O catálogo geral é uma arquitetura executável e o piloto de eletromagnetismo é o primeiro módulo editorial. Os registros ainda não devem ser marcados como academicamente validados sem revisão humana efetiva.

## Decisão arquitetural incorporada — fonte única de dados

A implementação adota `data/*.json` como fonte canônica do acervo. O módulo `src/content.js` é somente um loader assíncrono e não pode conter uma cópia dos registros. A aplicação aguarda o carregamento desses arquivos antes de renderizar qualquer rota. Isso preserva a separação entre dados e interface e mantém o deploy estático compatível com GitHub Pages em `/fisica/`.
