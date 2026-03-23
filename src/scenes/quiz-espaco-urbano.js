/**
 * @class QuizEspacoUrbano1
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 1: Mobilidade sustentável prioriza...
 */
class QuizEspacoUrbano1 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "QuizEspacoUrbano1",

            "MOBILIDADE SUSTENTÁVEL\n PRIORIZA:",

            [
                "TRANSPORTE\n COLETIVO E MEIOS\n NÃO POLUENTES",
                "VEÍCULOS\n INDIVIDUAIS",
                "COMBUSTÍVEIS\n FOSSEÍS",
                "EXPANSÃO\n RODOVIÁRIA"
            ],

            0,

            [
                [800,220],
                [750,150],
                [650,180],
                [800,180],
            ],
            "QuizEspacoUrbano2"
        );
    }
}

/**
 * @class QuizEspacoUrbano2
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 2: Sanções econômicas são...
 */
class QuizEspacoUrbano2 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizEspacoUrbano2",

            "CIDADE GLOBAL É AQUELA \nCOM:",

            [
                "FORTE INFLUÊNCIA ECONÕMICA \nINTERNACIONAL",
                "ECONOMIA \nRURAL",
                "ISOLAMENTO \nCOMERCIAL",
                "BAIXA \nPOPULAÇÃO",
            ],

            0,

            [
                [800,220],
                [600,200],
                [700,200],
                [650,180]
            ],
            "QuizEspacoUrbano3"
        );
    }
}

/**
 * @class QuizEspacoUrbano3
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 3: A monocultura pode causar...
 */
class QuizEspacoUrbano3 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizEspacoUrbano3",

            "PLANEJAMENTO URBANO \nBUSCA:",

            [
                "DIMINUIR \nMORADIAS",
                "ORGANIZAR O \nCRESCIMENTO DA \nCIDADE",
                "REDUZIR \nSERVIÇOS",
                "AUMENTAR \nCONGESTIONAMENTOS"
            ],

            1,

            [
                [700,200],
                [800,250],
                [700,200],
                [900,200]
            ],
            "ResultadoEspacoUrbano"
        );
    }
}

/**
 * @class QuizEspacoUrbano4
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 4: A biodiversidade é importante porque...
 */
class QuizEspacoUrbano4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 4 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizEspacoUrbano4",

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
            "QuizEspacoUrbano5"
        )
    }
}

/**
 * @class QuizEspacoUrbano5
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 5: Mudanças climáticas intensificam...
 */
class QuizEspacoUrbano5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 5 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizEspacoUrbano5",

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
            "QuizEspacoUrbano6"
        )
    }
}

/**
 * @class QuizEspacoUrbano6
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 6: Multipolaridade indica...
 */
class QuizEspacoUrbano6 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 6 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizEspacoUrbano6",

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
