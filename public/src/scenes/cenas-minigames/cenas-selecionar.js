// GEOPOLÍTICA

class SelecionarGeopolitica1 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase,) {
        super("SelecionarGeopolitica1",
            "ASSOCIE AS ORGANIZAÇÕES \nINTERNACIONAIS ÀS SUAS SEDES",
            [
                "ONU",
                "OTAN",
                "MERCOSUL",
            ],
            "mapa-metade-mundi-azul",
            "assets/mapas/mapa-metade-mundo-azul.png",
            [[350, 100], [350, 100], [350, 100]],
            [[-106, -146], [188, -195], [-51, 203]],
            "ResultadoGeoPolitica"
        )
    }
}

class SelecionarGeopolitica2 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase,) {
        super("SelecionarGeopolitica2",
            "ASSOCIE PAÍES AOS BRICS",
            [
                "BRASIL",
                "RÚSSIA",
                "ÁFRICA DO SUL",
                "ÍNDIA",
                "CHINA"
            ],
            "mapa-mundi-verde",
            "assets/mapas/mapa-mundi-verde.png",
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]],
            [[-235, 87], [188, -195], [24, 140], [218, -50], [326, -85]],
            "ResultadoGeoPolitica")
    }
}

class SelecionarGeopolitica3 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarGeopolitica3",
            "ASSOCIE OS PRINCIPAIS\n POLOS TECNOLÓGICOS",
            [
                "VALE DO SILÍCIO",
                "SHENZEN",
                "BANGALORE",
                "SEUL"
            ],
            "mapa-mundi-verde1",
            "assets/mapas/mapa-mundi-verde.png",
            [[350, 100], [350, 100], [350, 100], [350, 100]],
            [[-450, -124], [339, -64], [218, -50], [408, -116]],
            "ResultadoGeoPolitica")
    }
}

// ESPAÇO URBANO

class SelecionarEspacoUrbano1 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarEspacoUrbano1",
            "ASSOCIE AS CIDADES PORTUÁRIAS",
            [
                "SANTOS",
                "RECIFE",
                "SALVADOR",
                "RIO DE JANEIRO"
            ],
            "mapa-brasil",
            "assets/mapas/mapa-brasil-verde.png",
            [[350, 100], [350, 100], [350, 100], [350, 100]],
            [[101, 175], [330, -135], [259, -31], [177, 135]],
            "ResultadoEspacoUrbano"
        )
    }
}

class SelecionarEspacoUrbano2 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarEspacoUrbano2",
            "ASSOCIE AS CIDADES\n MAIS INDUSTRIALIZADAS",
            [
                "SÃO PAULO",
                "BRASÍLIA",
                "BELO HORIZONTE",
                "PORTO ALEGRE"
            ],
            "mapa-brasil",
            "assets/mapas/mapa-brasil-verde.png",
            [[350, 100], [350, 100], [350, 100], [350, 100]],
            [[101, 175], [107, -2], [176, 71], [33, 309]],
            "ResultadoEspacoUrbano"
        )
    }
}

class SelecionarEspacoUrbano3 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarEspacoUrbano3",
            "ASSOCIE AS GRANDES\n CIDADES BRASILEIRAS",
            [
                "SÃO PAULO",
                "BRASÍLIA",
                "FORTALEZA",
                "RIO DE JANEIRO"
            ],
            "mapa-brasil",
            "assets/mapas/mapa-brasil-verde.png",
            [[350, 100], [350, 100], [350, 100], [350, 100]],
            [[101, 175], [107, -2], [259, -203], [177, 135]],
            "ResultadoEspacoUrbano"
        )
    }
}

// GEOFÍSICA

class SelecionarGeoFisica1 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarGeoFisica1",
            "POSICIONE AS MASSAS DE AR",
            [
                "mEc",
                "mTa",
                "mPa",
                "mTc",
                "mEa"
            ],
            "mapa-america-sul",
            "assets/mapas/mapa-america-sul2.png",
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]],
            [[-90, -218], [228, 109], [-66, 236], [-21, -16], [215, -295]],
            "ResultadoGeofisica"
        )
    }
}

class SelecionarGeoFisica2 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super("SelecionarGeoFisica2",
            "ASSOCIE OS BIOMAS DO BRASIL",
            [
                "CAATINGA",
                "CERRADO",
                "MATA ATLANTICA",
                "PANTANAL",
                "PAMPA",
            ],
            "mapa-biomas",
            "assets/mapas/mapa-brasil-biomas2.png",
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]],
            [[294, -130], [148, 0], [233, 151], [-39, 84], [28, 345]],
            "ResultadoGeofisica"
        )
    }
}

class SelecionarGeoFisica3 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarGeoFisica3",
            "CONECTE AS ZONAS CLIMÁTICAS\nCOM OS RESPECTIVOS LOCAIS",
            [
                "EQUATORIAL",
                "TROPICAL",
                "SEMIÁRIDO",
                "SUBTROPICAL"
            ],
            "mapa-climas",
            "assets/mapas/mapa-brasil-zonas-climaticas.png",
            [[350, 100], [350, 100], [350, 100], [350, 100]],
            [
                [-140, -80],
                [50, 0],
                [222, -111],
                [30, 241],
                "ResultadoGeofisica"
            ],
        );
    }
}

// AGRO

class SelecionarAgrario1 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarAgrario1", 
            "ASSOCIE AS ÁREAS DO MAPA ÀS SUAS\n CARACTERÍSTICAS\nSOBRE À REFORMA AGRÁRIA", 
            [
                "DESIGUALDADE DE TERRAS", // Corresponde ao Ponto 1 (Amarelo/Nordeste)
                "MODERNIZAÇÃO AGRÍCOLA",  // Corresponde ao Ponto 2 (Vermelho/Centro-Sul)
                "GRILAGEM"                // Corresponde ao Ponto 3 (Azul/Norte)
            ],
            "mapa-agrario", 
            "assets/mapas/mapa-brasil-regioes.png", // Verifique o nome do arquivo
            [[450, 110], [450, 110], [450, 110]], // Botões um pouco maiores pelo texto longo
            [
                [147, -60],   // Ponto 1 (Nordeste)
                [79, 119],  // Ponto 2 (Centro-Sul)
                [-149, -173]   // Ponto 3 (Norte)
            ],
            "ResultadoAgricultura"
        );
    }
}

class SelecionarAgrario2 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarAgrario2", 
            "ASSOCIE CADA ATIVIDADE PECUÁRIA\nAO BIOMA PREDOMINANTE", 
            [
                "PECUÁRIA EXTENSIVA",   // Ponto na Amazônia (Verde)
                "CRIAÇÃO DE CAPRINOS",  // Ponto na Caatinga (Azul)
                "PECUÁRIA TRADICIONAL", // Ponto no Pampa (Rosa)
                "PECUÁRIA EM EXPANSÃO"  // Ponto no Cerrado (Vermelho)
            ],
            "mapa-pecuaria", 
            "assets/mapas/mapa-brasil-biomas2.png", // Nome do arquivo de imagem
            [[450, 100], [450, 100], [450, 100], [450, 100]], // Botões largos
            [
                [-50, -180], // Amazônia
                [294, -130],  // Caatinga
                [28, 345],   // Pampa
                [148, 0]    // Cerrado
            ],
            "ResultadoAgricultura"
        );
    }
}

class SelecionarAgrario3 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarAgrario3", 
            "CONECTE O PRODUTO COM SUA\nREGIÃO DE MAIOR PRODUÇÃO", 
            [
                "CANA DE AÇÚCAR", // Ponto 1 (Vermelho/Nordeste)
                "SOJA",           // Ponto 2 (Azul/Centro-Oeste)
                "ALGODÃO",        // Ponto 3 (Preto/Sudeste - MG/SP)
                "UVA"             // Ponto 4 (Amarelo/Sul)
            ],
            "mapa-producao", 
            "assets/mapas/mapa-brasil-regioes-politicas.png",
            [[450, 100], [450, 100], [450, 100], [450, 100]],
            [
                [212, -87],  // Cana de Açúcar (Nordeste - bolinha no vermelho)
                [-8, 29],    // Soja (Centro-Oeste - bolinha no azul)
                [151, 102],  // Algodão (Sudeste - bolinha no preto)
                [33, 241]   // Uva (Sul - bolinha no amarelo)
            ],
            "ResultadoAgricultura" 
        );
    }
}

// INDÚSTRIA

class SelecionarIndustria1 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarIndustria1",
            "ASSOCIE AS INDÚSTRIAS ÀS\nREGIÕES:",
            [
                "AUTOMOBILÍSTICA",      // Ponto no Sudeste (Amarelo)
                "TÊXTIL",    // Ponto no Nordeste (Preto)
                "AGROINDÚSTRIA",          // Ponto no  Centro-Oeste 
                "CALÇADISTA"  // Ponto no SUL
            ],
            "mapa-industrias",
            "assets/mapas/mapa-brasil-regioes-politicas.png",
            [[450, 100], [450, 100], [450, 100], [450, 100]],
            [
                [140, 130],  
                [221, -116],   
                [-29, 21],  
                [24, 249]    
            ],
            "ResultadoIndustria"
        );
    }
}

class SelecionarIndustria2 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarIndustria2",
            "ASSOCIE O PERFIL INDUSTRIAL\nÀ SUA RESPECTIVA REGIÃO",
            [
                "CONCENTRAÇÃO E TECNOLOGIA", // Sudeste 
                "AGROINDÚSTRIA E EXPORTAÇÃO", // Centro-Oeste
                "PÓLO MOVELEIRO E TÊXTIL",    // Sul
                "ZONA DE INCENTIVOS"   // Norte (Manaus)
            ],
            "mapa-industria-regioes",
            "assets/mapas/mapa-brasil-regioes-politicas.png",
            [[450, 100], [450, 100], [450, 100], [450, 100]],
            [
                [140, 130],  // Sudeste: Onde a indústria é mais diversa e tecnológica.
                [-29, 21],   // Centro-Oeste: Foco no processamento de grãos (soja/milho).
                [24, 249],  // Sul: Forte em calçados, móveis e tecidos.
                [-120, -150] // Norte: Zona Franca de Manaus (eletrônicos).
            ],
            "ResultadoIndustria" 
        );
    }
}

// Meio Ambiente

class SelecionarMeioAmbiente1 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarMeioAmbiente1", // Chave única da cena
            "ASSOCIE CADA TIPO DE CLIMA AO\nFENÔMENO AMBIENTAL PREDOMINANTE", // Pergunta
            [
                "CHUVAS INTENSAS",      // Corresponde ao Clima Equatorial (Rosa/Norte)
                "SECAS PROLONGADAS",    // Corresponde ao Semiárido (Verde claro/Nordeste)
                "FRENTES FRIAS",        // Corresponde ao Subtropical (Roxo/Sul)
                "ESTAÇÃO SECA E CHUVOSA" // Corresponde ao Tropical (Azul/Centro)
            ],
            "mapa-climas-impactos", // Chave da imagem
            "assets/mapas/mapa-brasil-zonas-climaticas.png", // Usamos o mesmo mapa de climas
            [[500, 100], [500, 100], [500, 100], [500, 100]], // Aumentei a largura para os textos longos
            [
                [-120, -100], // Chuvas Intensas (Bolinha na Amazônia - Rosa)
                [222, -111],   // Secas Prolongadas (Bolinha no Semiárido - Verde Claro)
                [30, 248],   // Frentes Frias (Bolinha no Sul - Roxo)
                [147, 109]    // Estação Seca/Chuvosa (Bolinha no Cerrado - Azul)
            ],
            "ResultadoMeioAmbiente" // Chave da próxima cena (ex: Tela Final)
        );
    }
}

class SelecionarMeioAmbiente2 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarMeioAmbiente2",
            "ASSOCIE O PERFIL INDUSTRIAL\nÀ SUA RESPECTIVA REGIÃO",
            [
                "ROMPIMENTO DE BARRAGEM", // Sudeste 
                "QUEIMADAS INTENSAS", // Centro-Oeste
                "INUNDAÇÕES SEVERAS",    // Sul
                "MANCHAS DE ÓLEO"   // Nordeste
            ],
            "mapa-industria-regioes",
            "assets/mapas/mapa-brasil-regioes-politicas.png",
            [[450, 100], [450, 100], [450, 100], [450, 100]],
            [
                [144, 66],  
                [-29, 21],   
                [24, 249],  
                [221, -116] 
            ],
            "ResultadoMeioAmbiente" 
        );
    }
}

class SelecionarMeioAmbiente3 extends BaseSelecionar {
    constructor() {
        super(
            "SelecionarMeioAmbiente3",
            "ASSOCIE O BIOMA AO SEU\nMAIOR DESAFIO AMBIENTAL",
            [
                "AVANÇO DA SOJA",    // Centro-Oeste (Cerrado)
                "GARIMPO ILEGAL",    // Norte (Amazônia)
                "EXPANSÃO URBANA",   // Litoral/Sudeste (Mata Atlântica)
                "DESERTIFICAÇÃO"     // Nordeste (Caatinga)
            ],
            "mapa-brasil-simples",
            "assets/mapas/mapa-brasil-regioes-politicas.png",
            [[450, 100], [450, 100], [450, 100], [450, 100]],
            [
                [-29, 21],   // Soja: Mato Grosso / Goiás
                [-120, -150], // Garimpo: Roraima / Pará
                [140, 130],  // Urbana: Rio de Janeiro / São Paulo
                [221, -116]   // Desertificação: Interior do Ceará / Bahia
            ],
            "ResultadoMeioAmbiente"
        );
    }
}