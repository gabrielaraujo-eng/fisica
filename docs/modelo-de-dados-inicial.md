# Modelo de dados inicial

**Status:** especificação conceitual 0.1  
**Princípio:** conteúdo científico, metadados editoriais, fontes e relações devem ser estruturas separadas e rastreáveis.

## 1. Campos comuns

Todo registro de conteúdo deve possuir:

- `id`: identificador estável e único.
- `type`: tipo da entidade.
- `slug`: identificador legível para URL.
- `title`: título principal.
- `summary`: resumo curto.
- `status`: rascunho, em pesquisa, em revisão científica, verificado, publicado ou necessita atualização.
- `reviewedAt`: data da última revisão.
- `createdAt` e `updatedAt`.
- `sourceIds`: fontes que sustentam o conteúdo.
- `relatedIds`: relações diretas relevantes.
- `level`: introdutório, conceitual, matemático ou avançado.

## 2. Entidades do piloto

### `Scientist`

`name`, `fullName`, `birth`, `death`, `origin`, `historicalContext`, `trajectory`, `contributions`, `works`, `collaborations`, `influences`, `influencedBy`, `awards`, `sourceIds`.

### `HistoricalEvent`

`title`, `dateStart`, `dateEnd`, `datePrecision`, `dateType`, `location`, `description`, `participants`, `areaIds`, `consequenceIds`, `sourceIds`.

`dateType` deve distinguir realização de experimento, publicação, formulação, apresentação ou período aproximado.

### `Theory`

`title`, `origin`, `foundations`, `postulates`, `mathematicalFormulation`, `evidence`, `validity`, `limitations`, `developments`, `applicationIds`, `equationIds`, `sourceIds`.

### `Equation`

`title`, `latex`, `plainText`, `areaIds`, `historicalContext`, `associatedScientistIds`, `variables`, `units`, `assumptions`, `validity`, `limitations`, `interpretation`, `derivation`, `exampleIds`, `relatedEquationIds`, `sourceIds`.

### `Experiment`

`title`, `date`, `researcherIds`, `objective`, `principle`, `historicalDescription`, `method`, `result`, `interpretation`, `importance`, `simulationId`, `limitations`, `sourceIds`.

### `Concept`

`title`, `definition`, `intuitiveExplanation`, `scientificExplanation`, `mathematicalFormulation`, `examples`, `units`, `prerequisiteIds`, `applicationIds`, `sourceIds`.

### `Application`

`title`, `principleIds`, `historicalDevelopment`, `equationIds`, `researcherIds`, `howItWorks`, `limitations`, `impact`, `sourceIds`.

### `Simulation`

`title`, `phenomenon`, `model`, `parameters`, `controls`, `outputs`, `graphs`, `equationIds`, `assumptions`, `limitations`, `accessibilityNotes`.

### `Source`

`id`, `author`, `title`, `year`, `publisherOrJournal`, `sourceType`, `doi`, `url`, `accessedAt`, `notes`, `license`.

`sourceType` deve distinguir fonte primária, secundária, institucional, educacional e recurso matemático auxiliar.

### `Connection`

`id`, `fromId`, `toId`, `relationType`, `description`, `dateStart`, `dateEnd`, `sourceIds`, `verificationStatus`, `notes`.

Tipos previstos: influência histórica, desenvolvimento teórico, confirmação experimental, previsão teórica, contradição ou revisão, aplicação tecnológica, fundamentação matemática e relação conceitual.

## 3. Regras de integridade

Uma conexão não pode existir sem origem, destino, tipo e descrição. Relações históricas devem ter pelo menos uma fonte apropriada antes de serem marcadas como verificadas. Datas aproximadas não devem ser armazenadas com falsa precisão. Uma equação publicada deve informar condições de validade e unidades quando aplicável. Uma simulação publicada deve declarar seu modelo e suas limitações.

## 4. Organização inicial dos arquivos

A primeira implementação estática poderá usar dados em JavaScript modular ou JSON separado por entidade, mantendo o conteúdo fora dos componentes de interface. A escolha entre JSON e módulos JavaScript será feita após o protótipo de busca e carregamento.

Estrutura conceitual:

```text
src/
  data/
    scientists/
    historical-events/
    theories/
    equations/
    experiments/
    concepts/
    applications/
    simulations/
    sources/
    connections/
  pages/
  components/
  styles/
  scripts/
```

A estrutura é uma proposta inicial, não uma implementação já realizada.
