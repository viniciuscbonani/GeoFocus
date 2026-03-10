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
        super("CenaAmazonia", "QUAL ÁREA \nREPRESENTA A\nAMAZÔNIA?", { min: 35, max: 40 }, "mapaBrasil", "assets/mapas/mapa-brasil.png", "CenaExemplo");
    }
}