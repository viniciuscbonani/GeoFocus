class Quiz1 extends BaseQuiz {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "Quiz1",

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
                [800,180]
            ]
        );
    }
}


class Quiz2 extends BaseQuiz {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Quiz2",

            "SANÇÕES ECONÔMICAS\n SÃO:",

            [
                "MEDIDAS PUNITIVAS",
                "ACORDOS COMERCIAIS",
                "TRATADOS CULTURAIS",
                "AJUDA\nHUMANITÁRIA"
            ],

            1,

            [
                [650,130],
                [650,130],
                [650,180],
                [650,180]
            ]
        );
    }
}


class Quiz3 extends BaseQuiz {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Quiz3",

            "A MONOCULTURA PODE\nCAUSAR:",

            [
                "DIVERSIFICAÇÃO\nAGRÍCOLA",
                "DESGASTE DO\nSOLO",
                "MAIOR\nBIODIVERSIDADE",
                "MENOS\nEROSÃO"
            ],

            2,

            [
                [700,220],
                [600,220],
                [700,220],
                [500,220]
            ]
        )
    }
}


class Quiz4 extends BaseQuiz {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Quiz4",

            "A BIODIVERSIDADE É\nIMPORTANTE PORQUE:",

            [
                "MANTÉM EQUILÍBRIO\nECOLÓGICO",
                "REDUZ PRODUÇÃO",
                "AUMENTA POLUIÇÃO",
                "DIMINUI\nRECURSOS"
    
            ],

            1,

            [
                [500,220],
                [750,170],
                [500,220],
                [500,220]
            ]
        )
    }
}


class Quiz5 extends BaseQuiz {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Quiz5",

            "MUDANÇAS CLIMÁTICAS\nINTENSIFICAM:",

            [
                "EVENTOS CLIMÁTICOS\nEXTREMOS",
                "ESTABILIDADE\nTÉRMICA",
                "CHUVAS REGULARES",
                "TEMPERATURAS\nCONSTANTES"

            ],

            1,

            [
                [600,220],
                [600,220],
                [600,170],
                [650,220]
            ]
        )
    }
}


class Quiz6 extends BaseQuiz {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Quiz6",

            "MULTIPOLARIDADE INDICA:",

            [
                "UM ÚNICO PAÍS\nDOMINANTE",
                "VÁRIOS CENTROS DE\nPODER MUNDIAL",
                "AUSÊNCIA DE\nPODER",
                "DOMÍNIO\nREGIONAL"

            ],

            2,

            [
                [650,220],
                [800,220],
                [500,220],
                [500,220]
            ]
        )
    }
}
