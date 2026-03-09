// Fase do Cerrado
class CenaCerrado extends BaseMapa {
    constructor() {
        // Passa: Nome da cena, Texto da Pergunta, Faixa de cor (G)
        super("CenaCerrado", "QUAL ÁREA \nREPRESENTA O\nDOMÍNIO \nMORFOCLIMÁTICO \nCERRADO??", { min: 162, max: 170 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaAmazonia");
    }
}

// Fase da Amazônia (Exemplo)
class CenaAmazonia extends BaseMapa {
    constructor() {
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 14, max: 20 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaRegioes");
    }
}

class CenaRegioes extends BaseMapa {
    constructor() {
        super("CenaRegioes", "EM QUAL \nREGIÃO DO\nBRASIL SE \nCONCENTRA A \nMAIOR \nPRODUÇÃO DE \nBOVINOS DO \nPAÍS?", { min: 71, max: 74 }, "mapaRegioes", "assets/mapas/br-regioes.png", "CenaRegioes");
    }
}
