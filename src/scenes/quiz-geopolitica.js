/**
 * @class GuerraFria
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class GuerraFria extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "GuerraFria",

            "QUAIS ERAM OS DOIS PAÍSES MAIS\nENVOLVIDOS NA GUERRA FRIA?",

            [
                "ISRAEL E CHINA",
                "TURQUIA E GRÉCIA",
                "REINO UNIDO E\nFRANÇA",
                "ESTADOS UNIDOS E\nUNIÃO SOVIÉTICA"
            ],

            3,

            [
                [650,130],
                [750,130],
                [650,180],
                [800,180],
            ],
            "SedesInternacionais"
        );
    }
}

/**
 * @class SancoesEconomicas
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 2: Sanções econômicas são...
 */
class SancoesEconomicas extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "SancoesEconomicas",

            "SANÇÕES ECONÔMICAS\n SÃO:",

            [
                "TRATADOS CULTURAIS",
                "ACORDOS COMERCIAIS",
                "MEDIDAS PUNITIVAS",
                "AJUDA\nHUMANITÁRIA"
            ],

            2,

            [
                [600,180],
                [600,180],
                [500,180],
                [650,180]
            ],
            "PolosTecnologicos"
        );
    }
}

/**
 * @class Multipolaridade
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 3: A monocultura pode causar...
 */
class Multipolaridade extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Multipolaridade",

            "MULTIPOLARIDADE INDICA:",

            [
                "UM ÚNICO PAÍS \nDOMINANTE",
                " VÁRIOS CENTROS DE \nPODER MUNDIAL",
                "AUSÊNCIA DE \nPODER",
                "DOMÍNIO \nREGIONAL"
            ],

            1,

            [
                [700,200],
                [800,200],
                [700,200],
                [600,200]
            ],
            "Brics"
        );
    }
}

