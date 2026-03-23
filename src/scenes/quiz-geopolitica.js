/**
 * @class QuizGeopolitica1
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class QuizGeopolitica1 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "QuizGeopolitica1",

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
            "QuizGeopolitica2"
        );
    }
}

/**
 * @class QuizGeopolitica2
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 2: Sanções econômicas são...
 */
class QuizGeopolitica2 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeopolitica2",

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
            "QuizGeopolitica3"
        );
    }
}

/**
 * @class QuizGeopolitica3
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 3: A monocultura pode causar...
 */
class QuizGeopolitica3 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeopolitica3",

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
            "ResultadoGeoPolitica"
        );
    }
}

/**
 * @class QuizGeopolitica4
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 4: A biodiversidade é importante porque...
 */
class QuizGeopolitica4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 4 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeopolitica4",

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
            "QuizGeopolitica5"
        )
    }
}

/**
 * @class QuizGeopolitica5
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 5: Mudanças climáticas intensificam...
 */
class QuizGeopolitica5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 5 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeopolitica5",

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
            "QuizGeopolitica6"
        )
    }
}

/**
 * @class QuizGeopolitica6
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 6: Multipolaridade indica...
 */
class QuizGeopolitica6 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 6 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeopolitica6",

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
