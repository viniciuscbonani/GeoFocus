// GEOPOLÍTICA

class SelecionarGeopolitica1 extends BaseSelecionar{
    constructor(chaveCena, perguntaTexto, opcoesTexto, caminhoArquivo, tamanhos, pontosPos, proximaFase, ){
        super("SelecionarGeopolitica1",
            "ASSOCIE AS ORGANIZAÇÕES \nINTERNACIONAIS ÀS SUAS SEDES",
            [
                "ONU", 
                "OTAN",
                "MERCOSUL",
            ],
            "assets/mapas/mapa-metade-mundo-azul.png",
            [[350, 100], [350, 100], [350, 100]],
            [[-106, -146], [188, -195], [-51, 203]],

        )
    }
}