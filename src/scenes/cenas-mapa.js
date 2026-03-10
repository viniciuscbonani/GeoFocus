// Fase do Cerrado
class CenaCerrado extends BaseMapa {
    constructor() {
        // Passa: Nome da cena, Texto da Pergunta, Faixa de cor (G), Chave da Imagem do Mapa, Caminho para o arquivo do mapa, Chave da próxima cena
        super("CenaCerrado", "QUAL ÁREA \nREPRESENTA O\nDOMÍNIO \nMORFOCLIMÁTICO \nCERRADO??", { min: 162, max: 170 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaAmazonia");
    }
}

// Fase da Amazônia (Exemplo)
class CenaAmazonia extends BaseMapa {
    constructor() {
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 35, max: 40 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaRegioes");
    }
}

// Fase das Regiões (Exemplo)
class CenaRegioes extends BaseMapa {
    constructor() {
        super("CenaRegioes", "EM QUAL \nREGIÃO DO \nBRASIL SE \nCONCENTRA A \nMAIOR \nPRODUÇÃO DE\n BOVINOS DO \nPAÍS?", { min: 46, max: 50 }, "mapaRegioes", "assets/mapas/br-regioes.png", "CenaExemplo");
    }
}

class CenaRegioes extends BaseMapa {
    constructor() {
        super("CenaRegioes", "EM QUAL \nREGIÃO DO\nBRASIL SE \nCONCENTRA A \nMAIOR \nPRODUÇÃO DE \nBOVINOS DO \nPAÍS?", { min: 71, max: 74 }, "mapaRegioes", "assets/mapas/br-regioes.png", "CenaRegioes");
    }
}
