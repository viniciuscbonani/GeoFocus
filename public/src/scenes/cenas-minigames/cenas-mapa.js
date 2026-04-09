// Arquivo: cenas-mapa.js
// Descrição: Este arquivo contém as classes das cenas de mapa para o jogo educacional de geografia.
// Cada cena representa uma fase onde o jogador deve identificar áreas específicas em mapas.
// Todas as classes estendem BaseMapa, que fornece a funcionalidade base para interações com mapas.

/**
 * @class CenaCerrado
 * @extends BaseMapa
 * @description Cena para a fase do Cerrado. O jogador deve identificar a área que representa o domínio morfoclimático Cerrado no mapa do Brasil.
 */
class CenaCerrado extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena do Cerrado com os parâmetros específicos para a fase.
     */
    constructor() {
        // Chama o construtor da classe pai (BaseMapa) com os parâmetros:
        // - Nome da cena: "CenaCerrado"
        // - Texto da pergunta: pergunta sobre o domínio morfoclimático Cerrado
        // - Faixa de cor (verde): valores RGB para destacar a área correta
        // - Chave da imagem do mapa: "mapaBrasil"
        // - Caminho do arquivo do mapa: imagem do mapa do Brasil
        // - Próxima cena: "SelecionarGeoFisica1" (cena de seleção após resposta)
        super("CenaCerrado", "QUAL ÁREA \nREPRESENTA O\nDOMÍNIO \nMORFOCLIMÁTICO \nCERRADO?", { min: 162, max: 170 }, "mapaBrasil", "assets/mapas/mapa-brasilOK.png", "SelecionarGeoFisica1");
    }
}

/**
 * @class CenaAmazonia
 * @extends BaseMapa
 * @description Cena para a fase da Amazônia. O jogador deve identificar a área que representa a Amazônia no mapa do Brasil.
 */
class CenaAmazonia extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da Amazônia com os parâmetros específicos para a fase.
     */
    constructor() {
        // Chama o construtor da classe pai com parâmetros para a fase da Amazônia
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 35, max: 40 }, "mapaBrasil", "assets/mapas/mapa-brasilOK.png", "SelecionarGeoFisica2");
    }
}

/**
 * @class CenaRegioes
 * @extends BaseMapa
 * @description Cena para a fase das Regiões. O jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaRegioes extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        // Parâmetros para a fase sobre produção de bovinos no Brasil
        super("CenaRegioes", "EM QUAL \nREGIÃO DO \nBRASIL SE \nCONCENTRA A \nMAIOR \nPRODUÇÃO DE\n BOVINOS DO \nPAÍS?", { min: 70, max: 77 }, "mapaRegioes", "assets/mapas/industrial3OK.png", "SelecionarAgrario1");
    }
}

/**
 * @class CenaGeopolitica
 * @extends BaseMapa
 * @description Cena para a fase de Geopolítica. O jogador deve identificar a área que representa a região do Mercosul.
 */
class CenaGeopolitica extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena de Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        // Fase sobre a região do Mercosul
        super("CenaGeopolitica", "QUAL ÁREA \nREPRESENTA A \nREGIÃO DO \nMERCOSUL?", { min: 110, max: 115 }, "mapaGeopolitica", "assets/mapas/industrial2OK.png", "SelecionarGeopolitica1");
    }
}

/**
 * @class CenaEspacoUrbano2
 * @extends BaseMapa
 * @description Cena para a segunda fase de Espaço Urbano. O jogador deve identificar onde está a maior metrópole do Brasil.
 */
class CenaEspacoUrbano2 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da segunda fase de Espaço Urbano.
     */
    constructor() {
        // Fase sobre a maior metrópole do Brasil
        super("CenaEspacoUrbano2", "OBSERVE \nO MAPA DO BRASIL.\n ONDE ESTÁ A MAIOR \nMETRÓPOLE DO \nPAÍS?", { min: 174, max: 185 }, "mapaEspacoUrbano2", "assets/mapas/mapaUrbano2OK.png", "SelecionarEspacoUrbano2");
    }
}

/**
 * @class CenaEspacoUrbano3
 * @extends BaseMapa
 * @description Cena para a terceira fase de Espaço Urbano. O jogador deve identificar a região com maior densidade demográfica.
 */
class CenaEspacoUrbano3 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da terceira fase de Espaço Urbano.
     */
    constructor() {
        // Fase sobre densidade demográfica
        super("CenaEspacoUrbano3", "EM QUAL REGIÃO \nDO MAPA SE\nCONCENTRA A \nMAIOR DENSIDADE \nDEMOGRÁFICA?", { min: -1, max: 2 }, "mapaEspacoUrbano3", "assets/mapas/mapaUrbano3OK.png", "SelecionarEspacoUrbano3");
    }
}

/**
 * @class CenaIndustrial1
 * @extends BaseMapa
 * @description Cena para a primeira fase Industrial. O jogador deve identificar a região com maior industrialização.
 */
class CenaIndustrial1 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da primeira fase Industrial.
     */
    constructor() {
        // Fase sobre industrialização no Brasil
        super("CenaIndustrial1", "QUAL REGIÃO\nAPRESENTA A\nMAIOR\nINDUSTRIALIZAÇÃO?", { min: 177, max: 183 }, "mapaIndustrial1", "assets/mapas/industrial1OK.png", "SelecionarIndustria1");
    }
}

/**
 * @class CenaIndustrial2
 * @extends BaseMapa
 * @description Cena para a segunda fase Industrial. O jogador deve identificar o continente que começou a Revolução Industrial.
 */
class CenaIndustrial2 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da segunda fase Industrial.
     */
    constructor() {
        // Fase sobre o início da Revolução Industrial
        super("CenaIndustrial2", "QUAL \nCONTINENTE\nCOMEÇOU A\nREVOLUCÃO\nINDUSTRIAL?", { min: 1, max: 5 }, "mapaIndustrial2", "assets/mapas/industrial2OK.png", "SelecionarIndustria2");
    }
}

/**
 * @class CenaIndustrial3
 * @extends BaseMapa
 * @description Cena para a terceira fase Industrial. O jogador deve identificar a região com menor presença industrial no Brasil.
 */
class CenaIndustrial3 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da terceira fase Industrial.
     */
    constructor() {
        // Fase sobre menor presença industrial no Brasil
        super("CenaIndustrial3", "QUAL ÁREA\nREPRESENTA A\nREGIÃO COM\nMENOR PRESENÇA\nINDUSTRIAL NO\nBRASIL?", { min: 177, max: 183 }, "mapaIndustrial3", "assets/mapas/industrial3OK.png", "QuizIndustria4");
    }
}

// NOVOS MAPAS - Fases adicionais

/**
 * @class CenaCottonBelt
 * @extends BaseMapa
 * @description Cena para a fase do Cotton Belt nos EUA. O jogador deve identificar a região chamada Cotton Belt.
 */
class CenaCottonBelt extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena do Cotton Belt.
     */
    constructor() {
        // Fase sobre o Cotton Belt nos Estados Unidos
        super("CenaCottonBelt", "NOS EUA \nQUAL DAS \nREGIÕES É \nCHAMADA \nDE \nCOTTON \nBELT?", { min: 23, max: 27 }, "mapaCottonBelt", "assets/mapas/eua.png", "SelecionarAgrario2");
    }
}

/**
 * @class CenaAguaDoce
 * @extends BaseMapa
 * @description Cena para a fase da Água Doce. O jogador deve identificar a região de maior reserva de água doce no Brasil.
 */
class CenaAguaDoce extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da Água Doce.
     */
    constructor() {
        // Fase sobre reservas de água doce no Brasil
        super("CenaAguaDoce", "ONDE ESTÁ A \nREGIÃO DE \nMAIOR RESERVA DE \nÁGUA DOCE \nNO BRASIL?", { min: 157, max: 161 }, "mapaAguaDoce", "assets/mapas/reservadagua.png", "SelecionarMeioAmbiente1");
    }
}

/**
 * @class matopiba
 * @extends BaseMapa
 * @description Cena para a fase do Matopiba. O jogador deve identificar a região de maior expansão recente da fronteira agrícola no Matopiba.
 */
class matopiba extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena do Matopiba.
     */
    constructor() {
        // Fase sobre expansão agrícola no Matopiba
        super("matopiba", "EM QUAL REGIÃO \nOCORRE A \nMAIOR EXPANSÃO \nRECENTE DA \nFRONTEIRA AGRÍCOLA \nNO MATOPIBA?", { min: 175, max: 180 }, "mapaMatopiba", "assets/mapas/industrial3OK.png", "SelecionarAgrario3");
    }
}

/**
 * @class CenaZonaTropical
 * @extends BaseMapa
 * @description Cena para a fase da Zona Tropical. O jogador deve identificar qual é a zona tropical.
 */
class CenaZonaTropical extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da Zona Tropical.
     */
    constructor() {
        // Fase sobre a zona tropical
        super("CenaZonaTropical", "QUAL \nÉ \nA ZONA \nTROPICAL?", { min: 190, max: 196 }, "mapaZonaTropical", "assets/mapas/zonatropicalOK.png", "SelecionarGeoFisica3");
    }
}

/**
 * @class CenaMacrocefalia
 * @extends BaseMapa
 * @description Cena para a fase da Macrocefalia Urbana. O jogador deve identificar a região onde é mais visível o fenômeno da macrocefalia urbana.
 */
class CenaMacrocefalia extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da Macrocefalia Urbana.
     */
    constructor() {
        // Fase sobre macrocefalia urbana
        super("CenaMacrocefalia", "EM QUAL REGIÃO \nÉ MAIS VISÍVEL O \nFENÔMENO \nMACROCEFALIA URBANA", { min: -1, max: 2 }, "mapaMacrocefalia", "assets/mapas/industrial3OK.png", "SelecionarEspacoUrbano1");
    }
}

/**
 * @class CenaPreSal
 * @extends BaseMapa
 * @description Cena para a fase do Pré-Sal. O jogador deve identificar a região com maior influência na geopolítica do petróleo brasileiro devido à exploração no pré-sal.
 */
class CenaPreSal extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena do Pré-Sal.
     */
    constructor() {
        // Fase sobre geopolítica do petróleo e pré-sal
        super("CenaPreSal", "QUAL REGIÃO \nPOSSUI A MAIOR\n INFUÊNCIA NA \nGEOPOLÍTICA DO \nPETRÓLEO BRASILEIRO \n DEVIDO A EXPLORAÇÃO \n NO PRÉ-SAL?", { min: -1, max: 2 }, "mapaPreSal", "assets/mapas/industrial3OK.png", "SelecionarGeopolitica2");
    }
}

/**
 * @class CenaGeoPolitica3
 * @extends BaseMapa
 * @description Cena para a terceira fase de Geopolítica. O jogador deve identificar a região historicamente conhecida como o "Velho Mundo".
 */
class CenaGeoPolitica3 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da terceira fase de Geopolítica.
     */
    constructor() {
        // Fase sobre o "Velho Mundo"
        super("CenaGeoPolitica3", "QUAL\n REGIÃO\n É \nCONHECIDA \nHISTORICAMENTE \nCOMO O \n 'VELHO MUNDO??", { min: 1, max: 5 }, "mapaVelhoMundo", "assets/mapas/industrial2OK.png", "SelecionarGeopolitica3");
    }
}

