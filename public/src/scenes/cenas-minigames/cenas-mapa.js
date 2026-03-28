// Fase do Cerrado
/**
 * @class CenaCerrado
 * @extends BaseMapa
 * @description Cena para a fase do Cerrado, onde o jogador deve identificar a área que representa o domínio morfoclimático Cerrado no mapa do Brasil.
 */
class CenaCerrado extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena do Cerrado com os parâmetros específicos para a fase.
     */
    constructor() {
        // Passa: Nome da cena, Texto da Pergunta, Faixa de cor (G), Chave da Imagem do Mapa, Caminho para o arquivo do mapa, Chave da próxima cena
        super("CenaCerrado", "QUAL ÁREA \nREPRESENTA O\nDOMÍNIO \nMORFOCLIMÁTICO \nCERRADO?", { min: 162, max: 170 }, "mapaBrasil", "assets/mapas/mapa-brasilOK.png", "SelecionarGeoFisica1");
    }
}

// Fase da Amazônia (Exemplo)
/**
 * @class CenaAmazonia
 * @extends BaseMapa
 * @description Cena para a fase da Amazônia, onde o jogador deve identificar a área que representa a Amazônia no mapa.
 */
class CenaAmazonia extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena da Amazônia com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 35, max: 40 }, "mapaBrasil", "assets/mapas/mapa-brasilOK.png", "SelecionarGeoFisica2");
    }
}

// Fase das Regiões
/**
 * @class CenaRegioes
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaRegioes extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaRegioes", "EM QUAL \nREGIÃO DO \nBRASIL SE \nCONCENTRA A \nMAIOR \nPRODUÇÃO DE\n BOVINOS DO \nPAÍS?", { min: 70, max: 77 }, "mapaRegioes", "assets/mapas/industrial3OK.png", "SelecionarAgrario1");
    }
}

// Fase das Geopolítica
/**
 * @class CenaGeopolitica
 * @extends BaseMapa
 * @description Cena para a fase das Geopolítica, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaGeopolitica extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaGeopolitica", "QUAL ÁREA \nREPRESENTA A \nREGIÃO DE \nINFLUÊNCIA DO \nMERCOSUL?", { min: 110, max: 115 }, "mapaGeopolitica", "assets/mapas/industrial2OK.png", "SelecionarGeopolitica1");
    }
}


class CenaEspacoUrbano2 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaEspacoUrbano2", "OBSERVE O MAPA \nDO BRASIL. ONDE \nESTÁ A MAIOR \nMETRÓPOLE DO \nPAÍS?", { min: 174, max: 185 }, "mapaEspacoUrbano2", "assets/mapas/mapaUrbano2OK.png", "SelecionarEspacoUrbano2");
    }
}

class CenaEspacoUrbano3 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaEspacoUrbano3", "EM QUAL REGIÃO \nDO MAPA SE\nCONCENTRA A \nMAIOR DENSIDADE \nDEMOGRÁFICA?", { min: -1, max: 2 }, "mapaEspacoUrbano3", "assets/mapas/mapaUrbano3OK.png", "SelecionarEspacoUrbano3");
    }
}

class CenaIndustrial1 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaIndustrial1", "QUAL REGIÃO\nAPRESENTA A\nMAIOR\nINDUSTRIALIZAÇÃO?", { min: 177, max: 183 }, "mapaIndustrial1", "assets/mapas/industrial1OK.png", "SelecionarIndustria1");
    }
}

class CenaIndustrial2 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaIndustrial2", "QUAL \nCONTINENTE\nCOMEÇOU A\nREVOLUCÃO\nINDUSTRIAL?", { min: 1, max: 5 }, "mapaIndustrial2", "assets/mapas/industrial2OK.png", "SelecionarIndustria2");
    }
}

class CenaIndustrial3 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Geopolítica com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaIndustrial3", "QUAL ÁREA\nREPRESENTA A\nREGIÃO COM\nMENOR PRESENÇA\nINDUSTRIAL NO\nBRASIL?", { min: 177, max: 183 }, "mapaIndustrial3", "assets/mapas/industrial3OK.png", "QuizIndustria4");
    }
}



//NOVOS MAPAS AQUI RAFARAFA RAFA RAFA RAFA
// Cotton Belt
/**
 * @class CenaCottonBelt
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaCottonBelt extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaCottonBelt", "NOS EUA \nQUAL DAS \nREGIÕES É \nCHAMADA \nDE \nCOTTON \nBELT?", { min: 23, max: 27 }, "mapaCottonBelt", "assets/mapas/eua.png", "SelecionarAgrario2");
    }
}


// Água Doce
/**
 * @class CenaAguaDoce
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaAguaDoce extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaAguaDoce", "ONDE ESTÁ A \nREGIÃO DE \nMAIOR RESERVA DE \nÁGUA DOCE \nNO BRASIL?", { min: 157, max: 161 }, "mapaAguaDoce", "assets/mapas/reservadagua.png", "SelecionarMeioAmbiente1");
    }
}



// MaToPiBa
/**
 * @class matopiba
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class matopiba extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("matopiba", "EM QUAL REGIÃO \nBRASILEIRA OCORRE A \nMAIOR EXPANSÃO \nRECENTE DA \nFRONTEIRA AGRÍCOLA \nNO MATOPIBA?", { min: 175, max: 180 }, "mapaMatopiba", "assets/mapas/industrial3OK.png", "SelecionarAgrario3");
    }
}



// zonatropical
/**
 * @class CenaZonaTropical
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaZonaTropical extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaZonaTropical", "QUAL \nÉ \nA ZONA \nTROPICAL?", { min: 190, max: 196 }, "mapaZonaTropical", "assets/mapas/zonatropicalOK.png", "SelecionarGeoFisica3");
    }
}



// macrocefalia
/**
 * @class CenaMacrocefalia
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaMacrocefalia extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaMacrocefalia", "EM QUAL REGIÃO É \nMAIS VISÍVEL O \nFENÔMENO \nMACROCEFALIA URBANA", { min: -1, max: 2 }, "mapaMacrocefalia", "assets/mapas/industrial3OK.png", "SelecionarEspacoUrbano1");
    }
}

// preSal
/**
 * @class CenaPreSal
 * @extends BaseMapa
 * @description Cena para a fase das Regiões, onde o jogador deve identificar a região do Brasil com maior produção de bovinos.
 */
class CenaPreSal extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaPreSal", "QUAL REGIÃO POSSUI A \nMAIOR INFUÊNCIA NA \nGEOPOLÍTICA DO \nPETRÓLEO BRASILEIRO \n DEVIDO A EXPLORAÇÃO \n NO PRÉ-SAL?", { min: -1, max: 2 }, "mapaPreSal", "assets/mapas/industrial3OK.png", "SelecionarGeopolitica2");
    }
}

class CenaGeoPolitica3 extends BaseMapa {
    /**
     * @constructor
     * @description Inicializa a cena das Regiões com os parâmetros específicos para a fase.
     */
    constructor() {
        super("CenaGeoPolitica3", "QUAL\n REGIÃO\n É \n HISTORICAMENTE \nCONHECIDA \nCOMO O \n 'VELHO MUNDO??", { min: 1, max: 5 }, "mapaVelhoMundo", "assets/mapas/industrial2OK.png", "SelecionarGeopolitica3");
    }
}

