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
            "SelecionarGeopolitica2"
        )
    }
}

class SelecionarGeopolitica2 extends BaseSelecionar {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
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
            [[-235, 87], [188, -195], [24, 140], [218, -50], [326, -85]])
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
            [[-450, -124], [339, -64], [218, -50], [408, -116]])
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
            [[101, 175], [330, -135], [259, -31], [177, 135]]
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
            [[101, 175], [107, -2], [176, 71], [33, 309]]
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
            [[101, 175], [107, -2], [259, -203], [177, 135]]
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
            [[-90, -218], [228, 109], [-66, 236], [-21, -16], [215, -295]]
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
                "MATA ATLÂNTICA",
                "PANTANAL",
                "PAMPA",
            ],
            "mapa-biomas",
            "assets/mapas/mapa-brasil-biomas2.png",
            [[350, 100], [350, 100], [350, 100], [350, 100], [350, 100]],
            [[294, -130], [148, 0], [233, 151], [-39, 84], [28, 345]]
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
                [30, 241]
            ],
        );
    }
}