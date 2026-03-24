/**
 * @class QuizIndustria1
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 1: A desconcentração industrial ocorre quando...
 */
class QuizIndustria1 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "QuizIndustria1",

            "A DESCONCENTRAÇÃO\nINDUSTRIAL OCORRE QUANDO:",

            [
                "A PRODUÇÃO DIMINUI",
                "FÁBRICAS MIGRAM\nPARA NOVAS \nREGIÕES",
                " INDÚSTRIAS\nFECHAM",
                "O CONSUMO\n CAI"
            ],

            1,

            [
                [650,150],
                [800,220],
                [650,180],
                [800,180],
            ],
            "QuizIndustria2"
        );
    }
}

/**
 * @class QuizIndustria2
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 2: Sanções econômicas são...
 */
class QuizIndustria2 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizIndustria2",

            "A TERCEIRA REVOLUÇÃO \nINDUSTRIAL RELACIONA-SE À:",

            [
                "MÁQUINA A VAPOR",
                "ELETRICIDADE",
                "TECNOLOGIA \nDIGITAL E \nINFORMÁTICA",
                "AGRICULTURA \nMECANIZADA"
            ],

            2,

            [
                [600,180],
                [600,180],
                [600,220],
                [650,180]
            ],
            "QuizIndustria3"
        );
    }
}

/**
 * @class QuizIndustria3
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 3: A monocultura pode causar...
 */
class QuizIndustria3 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizIndustria3",

            "A INDÚSTRIA DE BASE \nPRODUZ:",

            [
                "BENS DE \nCONSUMO DIRETO",
                "INSUMOS PARA \nOUTRAS INDÚSTRIAS",
                "SERVIÇOS \nFINANCEIROS",
                "PRODUTOS \nARTESANAIS"
            ],

            1,

            [
                [700,200],
                [700,200],
                [700,200],
                [700,200]
            ],
            "ResultadoIndustria"
        );
    }
}

/**
 * @class QuizIndustria4
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 4: A biodiversidade é importante porque...
 */
class QuizIndustria4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 4 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizIndustria4",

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
            "QuizIndustria5"
        )
    }
}

/**
 * @class QuizIndustria5
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 5: Mudanças climáticas intensificam...
 */
class QuizIndustria5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 5 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizIndustria5",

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
            "QuizIndustria6"
        )
    }
}

/**
 * @class QuizIndustria6
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 6: Multipolaridade indica...
 */
class QuizIndustria6 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 6 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizIndustria6",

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
