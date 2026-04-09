/**
 * @fileoverview Arquivo contendo as cenas específicas de seleção e associação para diferentes temas.
 * Cada classe estende BaseSelecionar e define perguntas, opções, mapas e pontos de conexão.
 */

// GEOPOLÍTICA

/**
 * @class SelecionarGeopolitica1
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop (arrastar e soltar) para Geopolítica 1.
 * Objetivo: Ensinar ao aluno as sedes das principais organizações internacionais (ONU, OTAN, MERCOSUL).
 * Tipo: Seleção/Associação - O aluno arrasta as opções até os pontos corretos no mapa-múndi.
 * Conceito: Compreensão de geopolítica através da identificação de polos de poder mundial.
 */
class SelecionarGeopolitica1 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 1 de Geopolítica com organizações internacionais e suas sedes.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase,) {
        super("SelecionarGeopolitica1",
            "ASSOCIE AS ORGANIZAÇÕES \nINTERNACIONAIS ÀS SUAS SEDES", // Pergunta da atividade
            [ // Opções a serem associadas (botões arrastáveis)
                "ONU", // Organização das Nações Unidas
                "OTAN", // Organização do Tratado do Atlântico Norte
                "MERCOSUL", // Mercado Comum do Sul
            ],
            "mapa-metade-mundi-azul", // Chave da imagem do mapa
            "assets/mapas/mapa-metade-mundo-azul.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100]], // Tamanhos dos botões [largura, altura]
            [[-106, -146], [188, -195], [-51, 203]], // Posições dos pontos de destino no mapa [x, y]
            "ResultadoGeoPolitica" // Cena de resultado após completar
        )
    }
}

/**
 * @class SelecionarGeopolitica2
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Geopolítica 2.
 * Objetivo: Identificar os 5 países componentes do bloco econômico BRICS (Brasil, Rússia, Índia, China, África do Sul).
 * Tipo: Seleção/Associação - O aluno posiciona cada país no mapa-múndi com base na organização geopolítica.
 * Conceito: Noção de blocos econômicos emergentes e poder geopolítico no século XXI.
 */
class SelecionarGeopolitica2 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 2 de Geopolítica com países do BRICS.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase,) {
        super("SelecionarGeopolitica2",
            "ASSOCIE PAÍSES AOS BRICS", // Pergunta da atividade
            [ // Países membros do BRICS
                "BRASIL",
                "RÚSSIA",
                "ÁFRICA DO SUL",
                "ÍNDIA",
                "CHINA"
            ],
            "mapa-mundi-verde", // Chave da imagem do mapa-múndi
            "assets/mapas/mapa-mundi-verde.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[-235, 87], [188, -195], [24, 140], [218, -50], [326, -85]], // Posições dos países no mapa
            "ResultadoGeoPolitica2" // Próxima cena
        )
    }
}

/**
 * @class SelecionarGeopolitica3
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Geopolítica 3.
 * Objetivo: Localizar os principais polos tecnológicos mundiais (Vale do Silício, Shenzhen, Bangalore, Seul).
 * Tipo: Seleção/Associação - O aluno arrasta cada polo até sua localização correta no mapa.
 * Conceito: Compreensão da distribuição da inovação tecnológica e centros de poder digital globais.
 */
class SelecionarGeopolitica3 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 3 de Geopolítica com polos tecnológicos mundiais.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarGeopolitica3",
            "ASSOCIE OS PRINCIPAIS\n POLOS TECNOLÓGICOS", // Pergunta da atividade
            [ // Principais centros tecnológicos mundiais
                "VALE DO SILÍCIO", // Silicon Valley, EUA
                "SHENZEN", // China
                "BANGALORE", // Índia
                "SEUL" // Coreia do Sul
            ],
            "mapa-mundi-verde1", // Chave da imagem do mapa
            "assets/mapas/mapa-mundi-verde.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[-450, -124], [339, -64], [218, -50], [408, -116]], // Posições dos polos no mapa
            "ResultadoGeoPolitica3" // Próxima cena
        )
    }
}

// ESPAÇO URBANO

/**
 * @class SelecionarEspacoUrbano1
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Espaço Urbano 1.
 * Objetivo: Identificar as principais cidades portuárias brasileiras (Santos, Recife, Salvador, Rio de Janeiro).
 * Tipo: Seleção/Associação - O aluno posiciona cada cidade portuária no mapa do Brasil.
 * Conceito: Compreensão da importância econômica e geográfica dos portos brasileiros no comércio nacional.
 */
class SelecionarEspacoUrbano1 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 1 de Espaço Urbano com cidades portuárias brasileiras.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarEspacoUrbano1",
            "ASSOCIE AS CIDADES PORTUÁRIAS", // Pergunta da atividade
            [ // Cidades portuárias brasileiras
                "SANTOS", // Porto de Santos, SP
                "RECIFE", // Porto de Recife, PE
                "SALVADOR", // Porto de Salvador, BA
                "RIO DE JANEIRO" // Porto do Rio de Janeiro, RJ
            ],
            "mapa-brasil", // Chave da imagem do mapa do Brasil
            "assets/mapas/mapa-brasil-verde.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[101, 175], [330, -135], [259, -31], [177, 135]], // Posições das cidades no mapa
            "ResultadoEspacoUrbano" // Próxima cena
        )
    }
}

/**
 * @class SelecionarEspacoUrbano2
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Espaço Urbano 2.
 * Objetivo: Localizar as grandes cidades industrializadas brasileiras (São Paulo, Brasília, Belo Horizonte, Porto Alegre).
 * Tipo: Seleção/Associação - O aluno arrasta cada cidade até sua posição correta no mapa.
 * Conceito: Compreensão da concentração industrial regional e sua relação com o desenvolvimento urbano.
 */
class SelecionarEspacoUrbano2 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 2 de Espaço Urbano com cidades industrializadas.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarEspacoUrbano2",
            "ASSOCIE AS CIDADES\n MAIS INDUSTRIALIZADAS", // Pergunta da atividade
            [ // Cidades com maior concentração industrial
                "SÃO PAULO", // Centro industrial do Sudeste
                "BRASÍLIA", // Capital administrativa
                "BELO HORIZONTE", // Centro industrial de MG
                "PORTO ALEGRE" // Centro industrial do Sul
            ],
            "mapa-brasil", // Chave da imagem do mapa
            "assets/mapas/mapa-brasil-verde.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[101, 175], [107, -2], [176, 71], [33, 309]], // Posições das cidades no mapa
            "ResultadoEspacoUrbano2" // Próxima cena
        )
    }
}

/**
 * @class SelecionarEspacoUrbano3
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Espaço Urbano 3.
 * Objetivo: Identificar as grandes metrópoles brasileiras (São Paulo, Brasília, Fortaleza, Rio de Janeiro).
 * Tipo: Seleção/Associação - O aluno posiciona cada metrópole no mapa brasileiro.
 * Conceito: Reconhecimento das principais cidades e sua importância na urbanização do Brasil.
 */
class SelecionarEspacoUrbano3 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 3 de Espaço Urbano com grandes metrópoles brasileiras.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarEspacoUrbano3",
            "ASSOCIE AS GRANDES\n CIDADES BRASILEIRAS", // Pergunta da atividade
            [ // Grandes metrópoles brasileiras
                "SÃO PAULO", // Maior cidade do país
                "BRASÍLIA", // Capital federal
                "FORTALEZA", // Grande cidade do Nordeste
                "RIO DE JANEIRO" // Cidade turística e cultural
            ],
            "mapa-brasil", // Chave da imagem do mapa
            "assets/mapas/mapa-brasil-verde.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[101, 175], [107, -2], [259, -203], [177, 135]], // Posições das cidades no mapa
            "ResultadoEspacoUrbano3" // Próxima cena
        )
    }
}

// GEOFÍSICA

/**
 * @class SelecionarGeoFisica1
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Geofísica 1.
 * Objetivo: Posicionar corretamente as 5 massas de ar da América do Sul (mEc, mTa, mPa, mTc, mEa).
 * Tipo: Seleção/Associação - O aluno arrasta cada massa de ar até sua zona de influência climática.
 * Conceito: Compreensão dos sistemas climáticos e massas de ar que influenciam o clima da região.
 */
class SelecionarGeoFisica1 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 1 de Geofísica com massas de ar da América do Sul.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarGeoFisica1",
            "POSICIONE AS MASSAS DE AR", // Pergunta da atividade
            [ // Massas de ar da América do Sul
                "mEc", // Massa Equatorial Continental
                "mTa", // Massa Tropical Atlântica
                "mPa", // Massa Polar Atlântica
                "mTc", // Massa Tropical Continental
                "mEa" // Massa Equatorial Atlântica
            ],
            "mapa-america-sul", // Chave da imagem do mapa da América do Sul
            "assets/mapas/mapa-america-sul2.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[-90, -218], [228, 109], [-66, 236], [-21, -16], [215, -295]], // Posições das massas de ar no mapa
            "ResultadoGeofisica" // Próxima cena
        )
    }
}

/**
 * @class SelecionarGeoFisica2
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Geofísica 2.
 * Objetivo: Localizar os 5 biomas brasileiros (Caatinga, Cerrado, Mata Atlântica, Pantanal, Pampa).
 * Tipo: Seleção/Associação - O aluno arrasta cada bioma até sua região correspondente no mapa.
 * Conceito: Compreensão da biodiversidade brasileira e distribuição espacial dos diferentes ecossistemas.
 */
class SelecionarGeoFisica2 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 2 de Geofísica com biomas brasileiros.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarGeoFisica2",
            "ASSOCIE OS BIOMAS DO BRASIL", // Pergunta da atividade
            [ // Biomas brasileiros
                "CAATINGA", // Bioma do Nordeste
                "CERRADO", // Bioma do Centro-Oeste
                "MATA ATLANTICA", // Bioma litorâneo
                "PANTANAL", // Bioma de várzeas
                "PAMPA" // Bioma do Sul
            ],
            "mapa-biomas", // Chave da imagem do mapa de biomas
            "assets/mapas/mapa-brasil-biomas2.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [[294, -130], [148, 0], [233, 151], [-39, 84], [28, 345]], // Posições dos biomas no mapa
            "ResultadoGeofisica2" // Próxima cena
        )
    }
}

/**
 * @class SelecionarGeoFisica3
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Geofísica 3.
 * Objetivo: Conectar as 4 zonas climáticas brasileiras (Equatorial, Tropical, Semiárido, Subtropical) às suas regiões.
 * Tipo: Seleção/Associação - O aluno arrasta cada zona climática até o ponto correto no mapa de climas.
 * Conceito: Compreensão das variações climáticas do Brasil de acordo com latitude e fatores geográficos.
 */
class SelecionarGeoFisica3 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 3 de Geofísica com zonas climáticas brasileiras.
     */
    constructor() {
        super(
            "SelecionarGeoFisica3",
            "CONECTE AS ZONAS CLIMÁTICAS\nCOM OS RESPECTIVOS LOCAIS", // Pergunta da atividade
            [ // Zonas climáticas do Brasil
                "EQUATORIAL", // Clima equatorial
                "TROPICAL", // Clima tropical
                "SEMIÁRIDO", // Clima semiárido
                "SUBTROPICAL" // Clima subtropical
            ],
            "mapa-climas", // Chave da imagem do mapa de climas
            "assets/mapas/mapa-brasil-zonas-climaticas.png", // Caminho do arquivo do mapa
            [[350, 100], [350, 100], [350, 100], [350, 100]], // Tamanhos dos botões
            [ // Posições das zonas climáticas no mapa
                [-140, -80], // Equatorial (Norte)
                [50, 0], // Tropical (Centro)
                [222, -111], // Semiárido (Nordeste)
                [30, 241], // Subtropical (Sul)
            ],
            "ResultadoGeofisica3" // Próxima cena
        );
    }
}

// AGRO

/**
 * @class SelecionarAgrario1
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Agrário 1.
 * Objetivo: Associar problemas da reforma agrária (Desigualdade de Terras, Modernização Agrícola, Grilagem) às regiões.
 * Tipo: Seleção/Associação - O aluno arrasta cada problema até sua região predominante no Brasil.
 * Conceito: Compreensão das questões fundiárias e agrícolas distribuídas nas diferentes regiões brasileiras.
 */
class SelecionarAgrario1 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 1 de Agrário com pontos da reforma agrária.
     */
    constructor() {
        super(
            "SelecionarAgrario1", 
            "ASSOCIE AS ÁREAS AOS PONTOS\nDA REFORMA AGRÁRIA", // Pergunta da atividade
            [ // Pontos relacionados à reforma agrária
                "DESIGUALDADE DE TERRAS", // Corresponde ao Nordeste
                "MODERNIZAÇÃO AGRÍCOLA",  // Corresponde ao Centro-Sul
                "GRILAGEM"                // Corresponde ao Norte
            ],
            "mapa-agrario", // Chave da imagem do mapa agrário
            "assets/mapas/mapa-brasil-regioes.png", // Caminho do arquivo do mapa
            [[450, 110], [450, 110], [450, 110]], // Tamanhos dos botões (um pouco maiores devido ao texto longo)
            [ // Posições dos pontos no mapa
                [147, -60],   // Nordeste (Desigualdade de Terras)
                [79, 119],  // Centro-Sul (Modernização Agrícola)
                [-149, -173]   // Norte (Grilagem)
            ],
            "ResultadoAgricultura" // Próxima cena
        );
    }
}

/**
 * @class SelecionarAgrario2
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Agrário 2.
 * Objetivo: Conectar atividades pecuárias (Extensiva, Caprinos, Tradicional, em Expansão) aos biomas principais.
 * Tipo: Seleção/Associação - O aluno arrasta cada atividade até seu bioma predominante no mapa.
 * Conceito: Compreensão da adaptação das atividades pecuárias aos diferentes ecossistemas brasileiros.
 */
class SelecionarAgrario2 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 2 de Agrário com atividades pecuárias e biomas.
     */
    constructor() {
        super(
            "SelecionarAgrario2", 
            "ASSOCIE CADA ATIVIDADE PECUÁRIA\nAO BIOMA PREDOMINANTE", // Pergunta da atividade
            [ // Atividades pecuárias
                "PECUÁRIA EXTENSIVA",   // Predominante na Amazônia
                "CRIAÇÃO DE CAPRINOS",  // Predominante na Caatinga
                "PECUÁRIA TRADICIONAL", // Predominante no Pampa
                "PECUÁRIA EM EXPANSÃO"  // Predominante no Cerrado
            ],
            "mapa-pecuaria", // Chave da imagem do mapa de pecuária
            "assets/mapas/mapa-brasil-biomas2.png", // Caminho do arquivo do mapa de biomas
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Tamanhos dos botões largos
            [ // Posições dos biomas no mapa
                [-50, -180], // Amazônia (Pecuária Extensiva)
                [294, -130],  // Caatinga (Criação de Caprinos)
                [28, 345],   // Pampa (Pecuária Tradicional)
                [148, 0]    // Cerrado (Pecuária em Expansão)
            ],
            "ResultadoAgricultura2" // Próxima cena
        );
    }
}

/**
 * @class SelecionarAgrario3
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Agrário 3.
 * Objetivo: Conectar produtos agrícolas (Cana de Açúcar, Soja, Algodão, Uva) às suas regiões de maior produção.
 * Tipo: Seleção/Associação - O aluno arrasta cada produto até a região onde é mais produzido.
 * Conceito: Compreensão da distribuição espacial da produção agrícola e especialização regional.
 */
class SelecionarAgrario3 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 3 de Agrário com produtos agrícolas e regiões.
     */
    constructor() {
        super(
            "SelecionarAgrario3", 
            "CONECTE O PRODUTO COM SUA\nREGIÃO DE MAIOR PRODUÇÃO", // Pergunta da atividade
            [ // Produtos agrícolas brasileiros
                "CANA DE AÇÚCAR", // Maior produção no Nordeste
                "SOJA",           // Maior produção no Centro-Oeste
                "ALGODÃO",        // Maior produção no Sudeste
                "UVA"             // Maior produção no Sul
            ],
            "mapa-producao", // Chave da imagem do mapa de produção
            "assets/mapas/mapa-brasil-regioes-politicas.png", // Caminho do arquivo do mapa político
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Tamanhos dos botões
            [ // Posições das regiões no mapa
                [212, -87],  // Nordeste (Cana de Açúcar)
                [-8, 29],    // Centro-Oeste (Soja)
                [151, 102],  // Sudeste (Algodão)
                [33, 241]   // Sul (Uva)
            ],
            "ResultadoAgricultura3" // Próxima cena
        );
    }
}

// INDÚSTRIA

/**
 * @class SelecionarIndustria1
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Indústria 1.
 * Objetivo: Associar tipos de indústria (Automobilística, Têxtil, Agroindústria, Calçadista) às suas regiões.
 * Tipo: Seleção/Associação - O aluno arrasta cada setor industrial até a região onde predomina.
 * Conceito: Compreensão da especialização industrial regional no Brasil e sua distribuição geográfica.
 */
class SelecionarIndustria1 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 1 de Indústria com indústrias e regiões brasileiras.
     */
    constructor() {
        super(
            "SelecionarIndustria1",
            "ASSOCIE AS INDÚSTRIAS ÀS\nREGIÕES:", // Pergunta da atividade
            [ // Indústrias e suas regiões predominantes
                "AUTOMOBILÍSTICA",      // Concentração no Sudeste
                "TÊXTIL",    // Concentração no Nordeste
                "AGROINDÚSTRIA",          // Concentração no Centro-Oeste
                "CALÇADISTA"  // Concentração no Sul
            ],
            "mapa-industrias", // Chave da imagem do mapa industrial
            "assets/mapas/mapa-brasil-regioes-politicas.png", // Caminho do arquivo do mapa
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Tamanhos dos botões
            [ // Posições das regiões no mapa
                [140, 130],  // Sudeste (Automobilística)
                [221, -116],   // Nordeste (Têxtil)
                [-29, 21],  // Centro-Oeste (Agroindústria)
                [24, 249]    // Sul (Calçadista)
            ],
            "ResultadoIndustria" // Próxima cena
        );
    }
}

/**
 * @class SelecionarIndustria2
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Indústria 2.
 * Objetivo: Associar perfis industriais regionais (Concentração/Tecnologia, Agroindústria, Pólo Moveleiro, Zona de Incentivos).
 * Tipo: Seleção/Associação - O aluno arrasta cada perfil até sua região correspondente.
 * Conceito: Compreensão das características e diferenças entre os polos industriais brasileiros.
 */
class SelecionarIndustria2 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 2 de Indústria com perfis industriais regionais.
     */
    constructor() {
        super(
            "SelecionarIndustria2",
            "ASSOCIE O PERFIL INDUSTRIAL\nÀ SUA RESPECTIVA REGIÃO", // Pergunta da atividade
            [ // Perfis industriais por região
                "CONCENTRAÇÃO E TECNOLOGIA", // Sudeste: Indústria mais diversa e tecnológica
                "AGROINDÚSTRIA E EXPORTAÇÃO", // Centro-Oeste: Processamento de grãos (soja/milho)
                "PÓLO MOVELEIRO E TÊXTIL",    // Sul: Forte em calçados, móveis e tecidos
                "ZONA DE INCENTIVOS"   // Norte: Zona Franca de Manaus (eletrônicos)
            ],
            "mapa-industria-regioes", // Chave da imagem do mapa industrial regional
            "assets/mapas/mapa-brasil-regioes-politicas.png", // Caminho do arquivo do mapa
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Tamanhos dos botões
            [ // Posições das regiões no mapa
                [140, 130],  // Sudeste
                [-29, 21],   // Centro-Oeste
                [24, 249],  // Sul
                [-120, -150] // Norte (Manaus)
            ],
            "ResultadoIndustria2" // Próxima cena
        );
    }
}

// Meio Ambiente

/**
 * @class SelecionarMeioAmbiente1
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Meio Ambiente 1.
 * Objetivo: Conectar fenômenos climáticos (Chuvas Intensas, Secas, Frentes Frias, Estação Seca/Chuvosa) aos climas.
 * Tipo: Seleção/Associação - O aluno arrasta cada fenômeno até sua zona climática correspondente.
 * Conceito: Compreensão dos fenômenos climáticos característicos de cada tipo de clima no Brasil.
 */
class SelecionarMeioAmbiente1 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 1 de Meio Ambiente com climas e fenômenos brasileiros.
     */
    constructor() {
        super(
            "SelecionarMeioAmbiente1", // Chave única da cena
            "ASSOCIE CADA CLIMA AO\nFENÔMENO PREDOMINANTE", // Pergunta da atividade
            [ // Fenômenos climáticos por tipo de clima
                "CHUVAS INTENSAS",      // Clima Equatorial (Norte)
                "SECAS PROLONGADAS",    // Clima Semiárido (Nordeste)
                "FRENTES FRIAS",        // Clima Subtropical (Sul)
                "ESTAÇÃO SECA E CHUVOSA" // Clima Tropical (Centro)
            ],
            "mapa-climas-impactos", // Chave da imagem do mapa de climas
            "assets/mapas/mapa-brasil-zonas-climaticas.png", // Caminho do arquivo do mapa
            [[500, 100], [500, 100], [500, 100], [500, 100]], // Tamanhos dos botões (largura aumentada para textos longos)
            [ // Posições dos fenômenos no mapa
                [-120, -100], // Chuvas Intensas (Amazônia)
                [222, -111],   // Secas Prolongadas (Semiárido)
                [30, 248],   // Frentes Frias (Sul)
                [147, 109]    // Estação Seca/Chuvosa (Cerrado)
            ],
            "ResultadoMeioAmbiente" // Próxima cena
        );
    }
}

/**
 * @class SelecionarMeioAmbiente2
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Meio Ambiente 2.
 * Objetivo: Associar desastres ambientais (Rompimento de Barragem, Queimadas, Inundações, Manchas de Óleo) às regiões.
 * Tipo: Seleção/Associação - O aluno arrasta cada desastre até a região onde ocorre predominantemente.
 * Conceito: Compreensão dos riscos ambientais regionais e impactos da atividade humana no Brasil.
 */
class SelecionarMeioAmbiente2 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 2 de Meio Ambiente com desastres ambientais.
     */
    constructor() {
        super(
            "SelecionarMeioAmbiente2",
            "ASSOCIE OS DESASTRES AMBIENTAIS\nÀS REGIÕES ONDE OCORREM", // Pergunta da atividade (corrigida)
            [ // Desastres ambientais por região
                "ROMPIMENTO DE BARRAGEM", // Sudeste (ex: Mariana)
                "QUEIMADAS INTENSAS", // Centro-Oeste (Cerrado/Amazônia)
                "INUNDAÇÕES SEVERAS",    // Sul (devido a chuvas intensas)
                "MANCHAS DE ÓLEO"   // Nordeste (contaminação costeira)
            ],
            "mapa-industria-regioes", // Chave da imagem do mapa
            "assets/mapas/mapa-brasil-regioes-politicas.png", // Caminho do arquivo do mapa
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Tamanhos dos botões
            [ // Posições das regiões no mapa
                [144, 66],  // Sudeste
                [-29, 21],   // Centro-Oeste
                [24, 249],  // Sul
                [221, -116] // Nordeste
            ],
            "ResultadoMeioAmbiente2" // Próxima cena
        );
    }
}

/**
 * @class SelecionarMeioAmbiente3
 * @extends BaseSelecionar
 * @description Atividade de drag-and-drop para Meio Ambiente 3.
 * Objetivo: Conectar biomas (Cerrado, Amazônia, Mata Atlântica, Caatinga) aos seus maiores desafios ambientais.
 * Tipo: Seleção/Associação - O aluno arrasta cada desafio até o bioma que mais sofre com o problema.
 * Conceito: Compreensão das ameaças ambientais específicas de cada ecossistema brasileiro.
 */
class SelecionarMeioAmbiente3 extends BaseSelecionar {
    /**
     * @constructor
     * @description Inicializa a cena de seleção 3 de Meio Ambiente com biomas e desafios ambientais.
     */
    constructor() {
        super(
            "SelecionarMeioAmbiente3",
            "ASSOCIE O BIOMA AO SEU\nMAIOR DESAFIO AMBIENTAL", // Pergunta da atividade
            [ // Desafios ambientais por bioma
                "AVANÇO DA SOJA",    // Centro-Oeste (Cerrado)
                "GARIMPO ILEGAL",    // Norte (Amazônia)
                "EXPANSÃO URBANA",   // Litoral/Sudeste (Mata Atlântica)
                "DESERTIFICAÇÃO"     // Nordeste (Caatinga)
            ],
            "mapa-brasil-simples", // Chave da imagem do mapa simples
            "assets/mapas/mapa-brasil-regioes-politicas.png", // Caminho do arquivo do mapa
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Tamanhos dos botões
            [ // Posições dos biomas/desafios no mapa
                [-29, 21],   // Cerrado (Avanço da Soja)
                [-120, -150], // Amazônia (Garimpo Ilegal)
                [140, 130],  // Mata Atlântica (Expansão Urbana)
                [221, -116]   // Caatinga (Desertificação)
            ],
            "ResultadoMeioAmbiente3" // Próxima cena
        );
    }
}