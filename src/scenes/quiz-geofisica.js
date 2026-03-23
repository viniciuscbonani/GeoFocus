/**
 * @class QuizGeoFisica1
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 1: Clima equatorial apresenta...
 */
class QuizGeoFisica1 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "QuizGeoFisica1",

            "CLIMA EQUATORIAL APRESENTA:",

            [
                "CHUVAS ESCASSAS",
                "ALTA UMIDADE E TEMPERATURAS",
                "INVERNOS LONGOS E SECOS",
                "GRANDE AMPLITUDE TÉRMICA"
            ],

            1,

            [
                [650,150],
                [750,150],
                [750,180],
                [800,180],
            ],
            "QuizGeoFisica2"
        );
    }
}

/**
 * @class QuizGeoFisica2
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 2: Desertos são comuns em áreas de...
 */
class QuizGeoFisica2 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeoFisica2",

            "DESERTOS SÃO COMUNS EM ÁREAS DE:",

            [
                "BAIXA PRESSÃO EQUATORIAL",
                "ALTA PRESSÃO SUBTROPICAL",
                "CLIMA POLAR",
                "FLORESTA DENSA"
            ],

            1,

            [
                [700,180],
                [700,180],
                [700,180],
                [700,180]
            ],
            "CenaCerrado"
        );
    }
}

/**
 * @class QuizGeoFisica3
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 3: Correntes marítimas frias podem...
 */
class QuizGeoFisica3 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeoFisica3",

            "CORRENTES MARÍTIMAS FRIAS PODEM:",

            [
                "AUMENTAR EVAPORAÇÃO",
                "ELEVAR TEMPERATURAS",
                "REDUZIR ÍNDICES DE CHUVA NO LITORAL",
                "FORMAR CICLONES"
            ],

            2,

            [
                [700,180],
                [700,180],
                [800,180],
                [600,180]
            ],
            "ResultadoGeofisica"
        );
    }
}

/**
 * @class QuizGeoFisica4
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 4: A formação dos biomas depende principalmente de...
 */
class QuizGeoFisica4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 4 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeoFisica4",

            "A FORMAÇÃO DOS BIOMAS\n DEPENDE PRINCIPALMENTE DE:",

            [
                "CARACTERÍSTICAS DO SOLO E CLIMA",
                "POPULAÇÃO URBANA",
                "PRODUÇÃO INDUSTRIAL",
                "ATIVIDADE TURÍSTICA"
    
            ],

            0,

            [
                [800,180],
                [700,180],
                [700,180],
                [700,180]
            ],
            "QuizGeoFisica5"
        )
    }
}

/**
 * @class QuizGeoFisica5
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 5: Chuvas orográficas ocorrem quando...
 */
class QuizGeoFisica5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 5 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeoFisica5",

            "CHUVAS OROGRÁFICAS \nOCORREM QUANDO:",

            [
                "O AR SOBE AO ENCONTRAR RELEVO ELEVADO",
                "O AR DESCE NAS MONTANHAS",
                "HÁ TERREMOTOS",
                "O SOLO É ÁRIDO"

            ],

            0,

            [
                [800,220],
                [700,220],
                [700,170],
                [700,220]
            ],
            "menuGeoFisica"
        )
    }
}

/**
 * @class QuizGeoFisica6
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 6: Multipolaridade indica...
 */
class QuizGeoFisica6 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 6 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizGeoFisica6",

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
