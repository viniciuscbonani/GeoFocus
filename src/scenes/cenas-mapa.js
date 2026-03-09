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
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 14, max: 20 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaExemplo");
    }
}