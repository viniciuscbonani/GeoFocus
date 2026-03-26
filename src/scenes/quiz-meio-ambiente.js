/**
 * @class Biodiversidade
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class Biodiversidade extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "Biodiversidade",

            "A BIODIVERSIDADE É \nIMPORTANTE PORQUE: ",

            [
                "MANTÉM EQUILÍBRIO \nECOLÓGICO",
                "REDUZ PRODUÇÃO",
                "AUMENTA \nPOLUIÇÃO",
                "DIMINUI \nRECURSOS"
            ],

            0,

            [
                [650,220],
                [750,130],
                [650,180],
                [800,180],
            ],
            "MaiorReserva"
        );
    }
}

/**
 * @class MudancasClimaticas
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 2: Sanções econômicas são...
 */
class MudancasClimaticas extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "MudancasClimaticas",

            "MUDANÇAS CLIMÁTICAS \nINTESIFICAM:",

            [
                "EVENTOS CLIMÁTICOS \nEXTREMOS",
                "ESTABILIDADE \nTÉRMICA",
                "CHUVAS REGULARES",
                "TEMPERATURAS \CONSTANTES"
            ],

            0,

            [
                [600,200],
                [600,180],
                [500,180],
                [650,180]
            ],
            "AmeacaAgro"
        );
    }
}

/**
 * @class DesenvolvimentoSustentavel
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 3: A monocultura pode causar...
 */
class DesenvolvimentoSustentavel extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "DesenvolvimentoSustentavel",

            "DESENVOLVIMENTO \nSUSTENTÁVEL EQUILIBRA:",

            [
                "LUCRO APENAS",
                "PRODUÇÃO \nINDUSTRIAL",
                "ECONOMIA \nSOCIEDADE E MEIO \nAMBIENTE",
                "CONSUMO \nELEVADO"
            ],

            2,

            [
                [700,200],
                [600,200],
                [750,250],
                [500,200]
            ],
            "Desmatamento"
        );
    }
}
