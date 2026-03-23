/**
 * @class QuizAgricultura1
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class QuizAgricultura1 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "QuizAgricultura1",

            " A REFORMA AGRÁRIA BUSCA:",

            [
                "CONCENTRAR \nTERRAS",
                "MELHOR DISTRIBUIR PROPRIEDADES RURAIS",
                "REDUZIR \nPRODUÇÃO",
                "INDUSTRIALIZAR \nCIDADES"
            ],

        1,

            [
                [650,130],
                [765,210],
                [650,180],
                [800,180],
            ],
            "QuizAgricultura2"
        );
    }
}

/**
 * @class QuizAgricultura2
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 2: Sanções econômicas são...
 */
class QuizAgricultura2 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizAgricultura2",

            "ÊXODO RURAL SIGNIFICA:",

            [
                "CRESCIMENTO \nAGRÍCOLA",
                " MIGRAÇÃO DO CAMPO \nPARA A CIDADE",
                "RETORNO AO \nCAMPO",
                "EXPANSÃO \nINDUSTRIAL"
            ],

            1,

            [
                [600,180],
                [600,210],
                [600,200],
                [650,180]
            ],
            "QuizAgricultura3"
        );
    }
}

/**
 * @class QuizAgricultura3
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 3: A monocultura pode causar...
 */
class QuizAgricultura3 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizAgricultura3",

            "A MONOCULTURA PODE\nCAUSAR:",

            [
                "DIVERSIFICAÇÃO\nAGRÍCOLA",
                "DESGASTE DO\nSOLO",
                "MAIOR\nBIODIVERSIDADE",
                "MENOS\nEROSÃO"
            ],

            1,

            [
                [700,200],
                [600,200],
                [700,200],
                [500,200]
            ],
            "ResultadoAgricultura"
        );
    }
}

/**
 * @class QuizAgricultura4
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 4: A biodiversidade é importante porque...
 */
class QuizAgricultura4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 4 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizAgricultura4",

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
            "QuizAgricultura5"
        )
    }
}

/**
 * @class QuizAgricultura5
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 5: Mudanças climáticas intensificam...
 */
class QuizAgricultura5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 5 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizAgricultura5",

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
            "QuizAgricultura6"
        )
    }
}

/**
 * @class QuizAgricultura6
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 6: Multipolaridade indica...
 */
class QuizAgricultura6 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 6 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizAgricultura6",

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
