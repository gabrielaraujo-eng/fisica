export const CONTENT = {
  "areas": [
    {
      "id": "classical-mechanics",
      "name": "Mecânica clássica",
      "summary": "Movimento, forças, energia, momento, gravitação e sistemas dinâmicos.",
      "period": "clássica",
      "status": "estrutura"
    },
    {
      "id": "analytical-mechanics",
      "name": "Mecânica analítica",
      "summary": "Formulações lagrangiana e hamiltoniana para sistemas físicos.",
      "period": "clássica",
      "status": "estrutura"
    },
    {
      "id": "fluids",
      "name": "Mecânica dos fluidos",
      "summary": "Escoamentos, pressão, viscosidade, turbulência e transporte.",
      "period": "clássica",
      "status": "estrutura"
    },
    {
      "id": "thermodynamics",
      "name": "Termodinâmica e física estatística",
      "summary": "Calor, energia, entropia, equilíbrio e comportamento coletivo.",
      "period": "clássica",
      "status": "estrutura"
    },
    {
      "id": "electromagnetism",
      "name": "Eletromagnetismo",
      "summary": "Carga, campos, circuitos, magnetismo, indução e ondas.",
      "period": "clássica",
      "status": "piloto"
    },
    {
      "id": "optics",
      "name": "Óptica e fotônica",
      "summary": "Luz, reflexão, refração, interferência, difração e lasers.",
      "period": "clássica/moderna",
      "status": "estrutura"
    },
    {
      "id": "relativity",
      "name": "Relatividade",
      "summary": "Espaço-tempo, gravitação, causalidade e geometria relativística.",
      "period": "moderna",
      "status": "estrutura"
    },
    {
      "id": "quantum",
      "name": "Mecânica quântica",
      "summary": "Quantização, estados, observáveis, medição e sistemas quânticos.",
      "period": "moderna",
      "status": "estrutura"
    },
    {
      "id": "atomic-molecular",
      "name": "Física atômica e molecular",
      "summary": "Estrutura da matéria, espectros e interação radiação-matéria.",
      "period": "moderna",
      "status": "estrutura"
    },
    {
      "id": "nuclear",
      "name": "Física nuclear",
      "summary": "Núcleos, radioatividade, reações, fissão e fusão.",
      "period": "moderna",
      "status": "estrutura"
    },
    {
      "id": "particles",
      "name": "Física de partículas",
      "summary": "Partículas elementares, interações fundamentais e Modelo Padrão.",
      "period": "contemporânea",
      "status": "estrutura"
    },
    {
      "id": "condensed-matter",
      "name": "Matéria condensada",
      "summary": "Sólidos, materiais quânticos, magnetismo e supercondutividade.",
      "period": "moderna/contemporânea",
      "status": "estrutura"
    },
    {
      "id": "astrophysics-cosmology",
      "name": "Astrofísica e cosmologia",
      "summary": "Estrelas, galáxias, universo em expansão e estruturas cósmicas.",
      "period": "contemporânea",
      "status": "estrutura"
    },
    {
      "id": "plasma",
      "name": "Física de plasmas",
      "summary": "Gases ionizados, campos coletivos e fenômenos espaciais e tecnológicos.",
      "period": "transversal",
      "status": "estrutura"
    },
    {
      "id": "computational",
      "name": "Física computacional",
      "summary": "Modelagem numérica, simulação, dados e métodos computacionais.",
      "period": "transversal",
      "status": "estrutura"
    },
    {
      "id": "applied",
      "name": "Física aplicada e experimental",
      "summary": "Instrumentação, materiais, medicina, ambiente e tecnologias.",
      "period": "transversal",
      "status": "estrutura"
    }
  ],
  "scientists": [
    {
      "birth": "1777-08",
      "contributionSummary": "Associado à demonstração publicada em 1820 de uma relação entre corrente elétrica e comportamento magnético de uma bússola.",
      "death": "1851",
      "id": "scientist-oersted",
      "name": "Hans Christian Ørsted",
      "notes": "Biografia detalhada, obra original e contexto intelectual ainda precisam de fontes adicionais.",
      "sourceIds": [
        "src-aps-oersted-1820"
      ],
      "status": "em_pesquisa",
      "type": "Scientist"
    },
    {
      "birth": "1791-09-22",
      "contributionSummary": "Pesquisador experimental associado à rotação eletromagnética, à indução eletromagnética, às linhas de força e a estudos sobre a relação entre magnetismo e luz.",
      "death": "1867-08-25",
      "id": "scientist-faraday",
      "name": "Michael Faraday",
      "notes": "As contribuições devem ser separadas por tipo: experimento, interpretação, conceito e influência posterior.",
      "sourceIds": [
        "src-aps-faraday-1821-1831",
        "src-faraday-researches-1914",
        "src-cern-faraday-maxwell"
      ],
      "status": "em_pesquisa",
      "type": "Scientist"
    },
    {
      "birth": "1831",
      "contributionSummary": "Físico e matemático associado à formulação teórica que unificou eletricidade, magnetismo e óptica em uma teoria de campos eletromagnéticos.",
      "death": "1879",
      "id": "scientist-maxwell",
      "name": "James Clerk Maxwell",
      "notes": "A relação entre a formulação histórica de Maxwell e a forma vetorial moderna exige revisão matemática específica.",
      "sourceIds": [
        "src-maxwell-treatise-1873",
        "src-iop-maxwell-equations",
        "src-cern-faraday-maxwell"
      ],
      "status": "em_pesquisa",
      "type": "Scientist"
    },
    {
      "birth": "1857",
      "contributionSummary": "Pesquisador associado às experiências que demonstraram fenômenos de ondas elétricas compatíveis com as previsões da teoria eletromagnética.",
      "death": "1894",
      "id": "scientist-hertz",
      "name": "Heinrich Rudolf Hertz",
      "notes": "A página deverá distinguir os trabalhos experimentais de Hertz das edições e traduções consultadas.",
      "sourceIds": [
        "src-hertz-electric-waves-1893",
        "src-iop-maxwell-equations"
      ],
      "status": "em_pesquisa",
      "type": "Scientist"
    }
  ],
  "historical-events": [
    {
      "areaIds": [
        "electromagnetism",
        "magnetostatics"
      ],
      "datePrecision": "day_reported_by_secondary_source",
      "dateStart": "1820-04-21",
      "dateType": "experiment_observation",
      "description": "Durante uma demonstração, uma corrente elétrica foi associada à deflexão de uma agulha de bússola próxima. O resultado foi publicado por Oersted em julho de 1820.",
      "id": "event-oersted-current-compass-1820",
      "notes": "A narrativa sobre o grau de acaso da observação requer tratamento historiográfico cuidadoso.",
      "participantIds": [
        "scientist-oersted"
      ],
      "sourceIds": [
        "src-aps-oersted-1820"
      ],
      "status": "em_pesquisa",
      "title": "Oersted observa a relação entre corrente elétrica e magnetismo",
      "type": "HistoricalEvent"
    },
    {
      "areaIds": [
        "electromagnetism",
        "applications"
      ],
      "datePrecision": "day_reported_by_secondary_source",
      "dateStart": "1821-09-03",
      "dateType": "experiment",
      "description": "Experimentos de Faraday culminaram na rotação eletromagnética, princípio associado ao desenvolvimento do motor elétrico.",
      "id": "event-faraday-rotation-1821",
      "participantIds": [
        "scientist-faraday"
      ],
      "sourceIds": [
        "src-aps-faraday-1821-1831"
      ],
      "status": "em_pesquisa",
      "title": "Rotação eletromagnética de Faraday",
      "type": "HistoricalEvent"
    },
    {
      "areaIds": [
        "electromagnetism",
        "induction"
      ],
      "datePrecision": "day_reported_by_secondary_source",
      "dateStart": "1831-08-29",
      "dateType": "experiment",
      "description": "Faraday observou uma corrente transitória em um circuito associado a uma bobina conectada a uma pilha, usando um anel de ferro com bobinas de cobre.",
      "id": "event-faraday-induction-1831",
      "notes": "A descrição matemática e a reconstrução experimental serão detalhadas em registro próprio.",
      "participantIds": [
        "scientist-faraday"
      ],
      "sourceIds": [
        "src-aps-faraday-1821-1831",
        "src-faraday-researches-1914"
      ],
      "status": "em_pesquisa",
      "title": "Experimentos de indução eletromagnética de Faraday",
      "type": "HistoricalEvent"
    },
    {
      "areaIds": [
        "electromagnetism",
        "physics-mathematics"
      ],
      "datePrecision": "year",
      "dateStart": "1873",
      "dateType": "publication",
      "description": "Publicação da obra de Maxwell sobre eletricidade e magnetismo, usada como fonte histórica para a formulação e organização da teoria eletromagnética.",
      "id": "event-maxwell-treatise-1873",
      "participantIds": [
        "scientist-maxwell"
      ],
      "sourceIds": [
        "src-maxwell-treatise-1873"
      ],
      "status": "em_pesquisa",
      "title": "Publicação de A Treatise on Electricity and Magnetism",
      "type": "HistoricalEvent"
    },
    {
      "areaIds": [
        "electromagnetism",
        "electromagnetic-waves"
      ],
      "datePrecision": "year_approximate_from_secondary_context",
      "dateStart": "1888",
      "dateType": "experimental_research",
      "description": "Pesquisas de Hertz forneceram evidências experimentais relacionadas à existência e propagação de ondas eletromagnéticas previstas pela teoria de Maxwell.",
      "id": "event-hertz-electric-waves-1888",
      "notes": "A cronologia fina deve distinguir data de experimento, publicação original e edição traduzida consultada.",
      "participantIds": [
        "scientist-hertz"
      ],
      "sourceIds": [
        "src-hertz-electric-waves-1893",
        "src-iop-maxwell-equations"
      ],
      "status": "em_pesquisa",
      "title": "Pesquisas de Hertz sobre ondas elétricas",
      "type": "HistoricalEvent"
    }
  ],
  "equations": [
    {
      "areaIds": [
        "electromagnetism",
        "induction"
      ],
      "associatedScientistIds": [
        "scientist-faraday"
      ],
      "id": "equation-faraday-induction-candidate",
      "latex": "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}",
      "plainText": "A força eletromotriz induzida é o negativo da taxa de variação do fluxo magnético.",
      "variables": [
        "𝓔 — força eletromotriz (V)",
        "ΦB — fluxo magnético (Wb)",
        "t — tempo (s)"
      ],
      "assumptions": "Forma concentrada para um circuito idealizado; a apresentação completa deve distinguir formulação integral e diferencial.",
      "validity": "Fenômenos de indução eletromagnética descritos pela eletrodinâmica clássica.",
      "limitations": "O sinal e a convenção de orientação dependem da escolha de normal e sentido do circuito.",
      "interpretation": "A indução se opõe à variação do fluxo que a produz.",
      "sourceIds": [
        "src-aps-faraday-1821-1831",
        "src-faraday-researches-1914"
      ],
      "status": "em_revisao_matematica",
      "title": "Lei de Faraday–Lenz",
      "type": "Equation"
    },
    {
      "areaIds": [
        "electromagnetism",
        "electromagnetic-waves"
      ],
      "associatedScientistIds": [
        "scientist-maxwell"
      ],
      "id": "equation-maxwell-system-candidate",
      "latex": "\\nabla\\cdot\\mathbf{E}=\\frac{\\rho}{\\varepsilon_0}\\quad;\\quad \\nabla\\cdot\\mathbf{B}=0\\quad;\\quad \\nabla\\times\\mathbf{E}=-\\frac{\\partial\\mathbf{B}}{\\partial t}\\quad;\\quad \\nabla\\times\\mathbf{B}=\\mu_0\\mathbf{J}+\\mu_0\\varepsilon_0\\frac{\\partial\\mathbf{E}}{\\partial t}",
      "plainText": "Fluxo elétrico ligado à carga; ausência de monopólos magnéticos; indução elétrica; campo magnético produzido por corrente e campo elétrico variável.",
      "variables": [
        "E — campo elétrico (N/C)",
        "B — campo magnético (T)",
        "ρ — densidade de carga (C/m³)",
        "J — densidade de corrente (A/m²)",
        "ε₀ — permissividade do vácuo",
        "μ₀ — permeabilidade do vácuo"
      ],
      "assumptions": "Representação diferencial moderna no vácuo, em unidades SI, com campos suficientemente regulares para os operadores usados.",
      "validity": "Eletrodinâmica clássica; materiais e meios macroscópicos exigem relações constitutivas adicionais.",
      "limitations": "A forma moderna não é uma transcrição literal da organização histórica de Maxwell. Não descreve efeitos quânticos nem toda a resposta microscópica da matéria.",
      "interpretation": "O sistema conecta fontes de campo, indução, conservação de carga e propagação eletromagnética.",
      "sourceIds": [
        "src-maxwell-treatise-1873",
        "src-iop-maxwell-equations",
        "src-nist-constants"
      ],
      "status": "em_revisao_matematica",
      "title": "Equações de Maxwell — representação moderna",
      "type": "Equation"
    }
  ],
  "experiments": [
    {
      "historicalEventId": "event-oersted-current-compass-1820",
      "id": "experiment-oersted-compass",
      "notes": "A simulação deverá distinguir o arranjo histórico de um modelo computacional educativo.",
      "principle": "Uma corrente elétrica produz efeitos magnéticos observáveis em uma bússola próxima.",
      "researcherIds": [
        "scientist-oersted"
      ],
      "simulationPlan": "Visualizar fio, bússola, sentido da corrente e deflexão com controle reversível de corrente.",
      "sourceIds": [
        "src-aps-oersted-1820"
      ],
      "status": "especificacao_pendente",
      "title": "Deflexão de uma bússola próxima a uma corrente",
      "type": "Experiment"
    },
    {
      "historicalEventId": "event-faraday-induction-1831",
      "id": "experiment-faraday-induction-ring",
      "notes": "O modelo numérico, as aproximações e os limites deverão ser definidos antes da implementação.",
      "principle": "Uma variação da corrente em uma bobina pode produzir uma resposta transitória em um circuito próximo por indução eletromagnética.",
      "researcherIds": [
        "scientist-faraday"
      ],
      "simulationPlan": "Controlar a variação temporal da corrente primária e exibir a resposta induzida no circuito secundário.",
      "sourceIds": [
        "src-aps-faraday-1821-1831",
        "src-faraday-researches-1914"
      ],
      "status": "especificacao_pendente",
      "title": "Indução em anel de ferro com duas bobinas",
      "type": "Experiment"
    }
  ],
  "sources": [
    {
      "author": "James Clerk Maxwell",
      "id": "src-maxwell-treatise-1873",
      "notes": "Obra histórica digitalizada; consultar a formulação original e distinguir sua apresentação da notação vetorial moderna.",
      "status": "selected",
      "title": "A Treatise on Electricity and Magnetism",
      "type": "primary_or_historical",
      "url": "https://archive.org/details/electricandmagne01maxwrich",
      "year": 1873
    },
    {
      "author": "Michael Faraday",
      "id": "src-faraday-researches-1914",
      "notes": "Edição pública posterior com seleção das pesquisas de Faraday; não substituir automaticamente a consulta às séries originais.",
      "status": "selected",
      "title": "Experimental Researches in Electricity",
      "type": "historical_edition",
      "url": "https://archive.org/details/experimentalrese00faraiala",
      "year": 1914
    },
    {
      "author": "Heinrich Hertz",
      "id": "src-hertz-electric-waves-1893",
      "notes": "Edição inglesa das pesquisas de Hertz sobre a propagação da ação elétrica.",
      "status": "selected",
      "title": "Electric Waves",
      "type": "historical_edition",
      "url": "https://archive.org/details/electricwavesbe00jonegoog",
      "year": 1893
    },
    {
      "author": "American Physical Society",
      "id": "src-aps-oersted-1820",
      "notes": "Contexto institucional sobre a observação e publicação de Oersted.",
      "status": "selected",
      "title": "July 1820: Oersted & Electromagnetism",
      "type": "institutional_secondary",
      "url": "https://www.aps.org/apsnews/2008/07/1820-oersted-electromagnetism",
      "year": 2008
    },
    {
      "author": "American Physical Society",
      "id": "src-aps-faraday-1821-1831",
      "notes": "Contexto sobre rotação eletromagnética, indução e experimentos de Faraday.",
      "status": "selected",
      "title": "September 4, 1821 and August 29, 1831: Faraday and Electromagnetism",
      "type": "institutional_secondary",
      "url": "https://www.aps.org/apsnews/2001/08/faraday-electromagnetism",
      "year": 2001
    },
    {
      "author": "Institute of Physics",
      "id": "src-iop-maxwell-equations",
      "notes": "Explicação didática da cadeia Oersted–Ampère–Faraday–Maxwell–Hertz e das aplicações.",
      "status": "selected",
      "title": "Maxwell’s equations",
      "type": "institutional_secondary",
      "url": "https://www.iop.org/explore-physics/big-ideas-physics/maxwells-equations"
    },
    {
      "author": "National Institute of Standards and Technology",
      "id": "src-nist-constants",
      "notes": "Referência para constantes, unidades, incertezas e valores recomendados pelo CODATA.",
      "status": "selected",
      "title": "NIST Reference on Constants, Units and Uncertainty",
      "type": "metrology_reference",
      "url": "https://physics.nist.gov/cuu/Constants/index.html"
    },
    {
      "author": "CERN Courier",
      "id": "src-cern-faraday-maxwell",
      "notes": "Contexto histórico e alerta contra narrativas excessivamente centradas em poucos indivíduos.",
      "status": "selected",
      "title": "Faraday, Maxwell, and the Electromagnetic Field",
      "type": "institutional_secondary",
      "url": "https://cerncourier.com/a/faraday-maxwell-and-the-electromagnetic-field-how-two-men-revolutionized-physics/",
      "year": 2014
    }
  ],
  "connections": [
    {
      "description": "A observação publicada por Oersted abriu uma linha de investigação sobre a relação entre corrente elétrica e magnetismo.",
      "fromId": "scientist-oersted",
      "id": "connection-oersted-to-ampere",
      "relationType": "experimental_development",
      "sourceIds": [
        "src-aps-oersted-1820"
      ],
      "toId": "electromagnetism",
      "verificationStatus": "em_pesquisa"
    },
    {
      "description": "Os experimentos de indução de Faraday fundamentam o conteúdo que será formalizado na lei de indução, após revisão matemática.",
      "fromId": "scientist-faraday",
      "id": "connection-faraday-to-induction",
      "relationType": "experimental_foundation",
      "sourceIds": [
        "src-aps-faraday-1821-1831",
        "src-faraday-researches-1914"
      ],
      "toId": "equation-faraday-induction-candidate",
      "verificationStatus": "em_pesquisa"
    },
    {
      "description": "A tradição de linhas de força e campo associada a Faraday é apresentada por fontes institucionais como parte do contexto que Maxwell traduziu em uma teoria matemática.",
      "fromId": "scientist-faraday",
      "id": "connection-faraday-to-maxwell",
      "notes": "A natureza e o grau da influência deverão ser refinados com historiografia especializada.",
      "relationType": "theoretical_influence",
      "sourceIds": [
        "src-iop-maxwell-equations",
        "src-cern-faraday-maxwell"
      ],
      "toId": "scientist-maxwell",
      "verificationStatus": "em_pesquisa"
    },
    {
      "description": "As pesquisas de Hertz são relacionadas às previsões de ondas eletromagnéticas da teoria de Maxwell.",
      "fromId": "scientist-maxwell",
      "id": "connection-maxwell-to-hertz",
      "relationType": "theoretical_prediction_and_experimental_test",
      "sourceIds": [
        "src-hertz-electric-waves-1893",
        "src-iop-maxwell-equations"
      ],
      "toId": "scientist-hertz",
      "verificationStatus": "em_pesquisa"
    }
  ]
};
