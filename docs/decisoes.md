# Registro operacional

## Estado atual

- **Etapa:** Fase 1 — pesquisa e planejamento científico.
- **Contexto recebido:** briefing completo arquivado em `00_Contexto/briefing-original.txt`.
- **Plano mestre:** criado em `01_Planejamento/plano-mestre.md`.
- **Taxonomia inicial:** criada para o piloto de eletromagnetismo.
- **Modelo de dados:** especificado conceitualmente para entidades e conexões.
- **Recorte de produto:** definido para o primeiro protótipo navegável.
- **Matriz de fontes:** criada com fontes primárias digitalizadas, APS, IOP, CERN Courier e NIST.
- **Dados estruturados:** criados registros iniciais de fontes, eventos, cientistas, equações, experimentos e conexões em JSON.
- **Implementação:** ainda não iniciada.
- **Pesquisa externa:** primeira rodada concluída; seleção detalhada por conteúdo ainda pendente.
- **Validação científica humana:** ainda não realizada.

## Decisões registradas

### D-001 — Preservar o briefing original

O texto enviado será mantido sem reescrita como documento-fonte do projeto. Sínteses e decisões ficarão em arquivos separados para preservar rastreabilidade.

### D-002 — Trabalhar por fases

A plataforma será desenvolvida progressivamente. O primeiro recorte é um núcleo de eletromagnetismo e suas conexões, por exercitar os principais tipos de conteúdo sem tentar representar toda a Física de uma só vez.

### D-003 — Separar conteúdo, dados e interface

A arquitetura deverá permitir adicionar e revisar conteúdos sem reprogramar a interface a cada novo registro.

### D-004 — GitHub como repositório e publicação

O código-fonte será hospedado no GitHub e a publicação web terá como destino preferencial o GitHub Pages. A solução deverá priorizar uma arquitetura estática; qualquer backend futuro deverá ser justificado por uma necessidade concreta.

### D-005 — Stack inicial simples

A implementação inicial usará HTML, CSS e JavaScript, sem TypeScript. Dependências serão adotadas apenas quando houver uma necessidade técnica clara e documentada.

### D-006 — Hierarquia de fontes

Obras primárias serão usadas para textos e formulações históricas; fontes institucionais serão usadas para contexto e explicação; NIST/CODATA será a referência prioritária para constantes, unidades e incertezas. Afirmações importantes deverão ser trianguladas quando possível.

## Pendências

- Definir o nome provisório da plataforma.
- Completar a seleção de fontes por entidade e por afirmação.
- Escolher a primeira equação e a primeira simulação a implementar.
- Definir identidade visual inicial.
- Definir a estrutura final do repositório GitHub.
- Avaliar necessidade de backend além do GitHub Pages.

## Próxima sessão

Revisar matematicamente as equações candidatas, ampliar as fontes por entidade e iniciar a estrutura do protótipo estático em HTML, CSS e JavaScript usando os JSON como dados separados da interface.


### D-007 — Elevar a entrega para uma plataforma científica de grande escala

A primeira versão é tratada como fundação técnica e não como produto concluído. A plataforma inteira passa a ser o objeto de desenvolvimento, com o eletromagnetismo como primeiro módulo editorial profundo. A taxonomia geral, os modelos de entidades e o workflow de fontes serão implementados antes da expansão de volume.

### D-008 — Auditoria antes da reconstrução

A auditoria de 5 de dezembro de 2026 registra que o catálogo inicial, a timeline, o grafo e o laboratório são provas de arquitetura, não módulos completos. A nova rodada deve elevar a home, separar módulos, aprofundar páginas de entidades, tornar relações navegáveis e testar o caminho `/fisica/` em produção.

### D-009 — JSON como única fonte canônica de dados

Os arquivos versionados em `data/*.json` são a única fonte canônica do acervo científico. `src/content.js` não mantém cópias nem registros editoriais: ele apenas carrega os JSON em runtime com caminhos relativos, preservando compatibilidade com GitHub Pages em `/fisica/`. Qualquer transformação futura deverá ser gerada explicitamente, ser reproduzível e não criar uma fonte concorrente versionada.

## Atualização de implementação — 5 de dezembro de 2026

A decisão D-009 foi aplicada: o loader assíncrono foi implementado e o boot da aplicação aguarda o carregamento antes de renderizar rotas. Permanecem abertas a modularização de `src/app.js`, a expansão dos modelos científicos e a evolução dos módulos de timeline, rede, busca e laboratório.
