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
        super("CenaCerrado", "QUAL ÁREA \nREPRESENTA O\nDOMÍNIO \nMORFOCLIMÁTICO \nCERRADO??", { min: 162, max: 170 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "ResultadoGeofisica");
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
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 35, max: 40 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaRegioes");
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
        super("CenaRegioes", "EM QUAL \nREGIÃO DO \nBRASIL SE \nCONCENTRA A \nMAIOR \nPRODUÇÃO DE\n BOVINOS DO \nPAÍS?", { min: 46, max: 50 }, "mapaRegioes", "assets/mapas/br-regioes.png", "CenaExemplo");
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
        super("CenaGeopolitica", "QUAL ÁREA \nREPRESENTA A \nREGIÃO DE \nINFLUÊNCIA DO \nMERCOSUL?", { min: 110, max: 115 }, "mapaGeopolitica", "ADD O MAPA CERTOO", "CenaExemplo");
    }
}