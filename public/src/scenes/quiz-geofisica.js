/**
 * @class ClimaEquatorial
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 1: Clima equatorial apresenta...
 */
class ClimaEquatorial extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "ClimaEquatorial",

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
            "FormacaoBiomas"
        );
    }
}

/**
 * @class Desertos
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 2: Desertos são comuns em áreas de...
 */
class Desertos extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Desertos",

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
            "ChuvasOrograficas"
        );
    }
}

/**
 * @class CorrentesMaritimas
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 3: Correntes marítimas frias podem...
 */
class CorrentesMaritimas extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "CorrentesMaritimas",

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
            "DominioMorfoclimatico"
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

