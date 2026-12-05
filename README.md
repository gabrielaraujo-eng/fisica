# Plataforma Científica — Enciclopédia Interativa da Física

> Uma obra digital de referência para explorar a construção do conhecimento físico: história, conceitos, teorias, equações, experimentos, aplicações e fronteiras científicas.

Este repositório é a fundação pública do projeto. O objetivo não é fingir que toda a Física está pronta, mas criar uma arquitetura capaz de crescer por muitos anos sem perder rigor, contexto histórico ou rastreabilidade.

## Escopo atual

A **plataforma inteira** está sendo estruturada desde o início. O primeiro módulo editorial implementado é o núcleo de **eletromagnetismo**, usado como campo de prova para o modelo de dados, a navegação, a busca, a linha do tempo, as conexões e o laboratório virtual.

O material científico inicial veio do plano e dos registros preparados no Drive. Os registros permanecem em `data/`; a interface não deve conter fatos científicos hardcoded dentro dos componentes.

## Arquitetura

- `src/` — aplicação modular em JavaScript, componentes, módulos e estilos.
- `data/` — registros versionáveis de cientistas, eventos, equações, experimentos, fontes e conexões.
- `docs/` — briefing original, plano mestre, decisões, taxonomia, modelo de dados e recorte editorial.
- `public/` — manifestos e ativos públicos.

A primeira versão usa HTML, CSS e JavaScript sem backend, adequada ao GitHub Pages. Busca, filtros, navegação e simulações rodam no cliente. Backend só deve entrar quando houver uma necessidade documentada, como edição colaborativa, autenticação, pesquisa em grande escala ou workflow editorial.

## Integridade editorial

Os registros atuais estão majoritariamente em `em_pesquisa`/candidatos. Isso é intencional. O site exibe o estado editorial e não declara validação científica humana que ainda não ocorreu. Cada afirmação publicada precisa ter fonte, data de revisão, limitações e distinção entre fonte primária e secundária.

## Desenvolvimento local

```bash
python3 -m http.server 3000
```

Abra `http://localhost:3000`. Não abra `index.html` diretamente, pois os módulos ES precisam de um servidor HTTP.

## Próxima escala

A sequência de expansão é: consolidar a arquitetura da informação; ampliar o catálogo por áreas e períodos; enriquecer páginas de conteúdo; adicionar carregamento sob demanda e indexação; desenvolver simulações com modelo documentado; criar workflow editorial e validação humana; então publicar novas áreas sem transformar o acervo em páginas vazias.
