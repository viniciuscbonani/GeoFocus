/**
 * @class QuizMeioAmbiente1
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class QuizMeioAmbiente1 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "QuizMeioAmbiente1",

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
            "QuizMeioAmbiente2"
        );
    }
}

/**
 * @class QuizMeioAmbiente2
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 2: Sanções econômicas são...
 */
class QuizMeioAmbiente2 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente2",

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
            "QuizMeioAmbiente3"
        );
    }
}

/**
 * @class QuizMeioAmbiente3
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 3: A monocultura pode causar...
 */
class QuizMeioAmbiente3 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente3",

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
            "ResultadoMeioAmbiente"
        );
    }
}

/**
 * @class QuizMeioAmbiente4
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 4: A biodiversidade é importante porque...
 */
class QuizMeioAmbiente4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 4 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente4",

            "A BIODIVERSIDADE É\nIMPORTANTE PORQUE:",

            [
                "AUMENTA POLUIÇÃO",
                "REDUZ PRODUÇÃO",
                "DIMINUI\nRECURSOS",
                "MANTÉM EQUILÍBRIO\nECOLÓGICO"
    
            ],

            3,

            [
                [500,220],
                [750,170],
                [500,220],
                [500,240]
            ],
            "QuizMeioAmbiente5"
        )
    }
}

/**
 * @class QuizMeioAmbiente5
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 5: Mudanças climáticas intensificam...
 */
class QuizMeioAmbiente5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 5 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente5",

            "MUDANÇAS CLIMÁTICAS\nINTENSIFICAM:",

            [
                "TEMPERATURAS\nCONSTANTES",
                "ESTABILIDADE\nTÉRMICA",
                "CHUVAS REGULARES",
                "EVENTOS CLIMÁTICOS\nEXTREMOS"

            ],

            3,

            [
                [650,220],
                [600,220],
                [600,170],
                [650,220]
            ],
            "QuizMeioAmbiente6"
        )
    }
}

/**
 * @class QuizMeioAmbiente6
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 6: Multipolaridade indica...
 */
class QuizMeioAmbiente6 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 6 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente6",

            "MULTIPOLARIDADE INDICA:",

            [
                "VÁRIOS CENTROS DE\nPODER MUNDIAL",
                "UM ÚNICO PAÍS\nDOMINANTE",
                "AUSÊNCIA DE\nPODER",
                "DOMÍNIO\nREGIONAL"

            ],

            0,

            [
                [700,220],
                [650,220],
                [500,220],
                [500,220]
            ],
            "MenuFases"
        )
    }
}
