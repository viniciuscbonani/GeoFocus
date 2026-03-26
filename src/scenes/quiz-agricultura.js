/**
 * @class ReformaAgraria
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class ReformaAgraria extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "ReformaAgraria",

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
            "Matopiba"
        );
    }
}

/**
 * @class ExodoRural
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 2: Sanções econômicas são...
 */
class ExodoRural extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "ExodoRural",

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
            "MaiorProducao"
        );
    }
}

/**
 * @class Monocultura
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 3: A monocultura pode causar...
 */
class Monocultura extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Monocultura",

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
            "CottonBelt"
        );
    }
}