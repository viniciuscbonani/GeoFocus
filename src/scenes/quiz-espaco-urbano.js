/**
 * @class MobilidadeSustentavel
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 1: Mobilidade sustentável prioriza...
 */
class MobilidadeSustentavel extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "MobilidadeSustentavel",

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
            "CidadesPortuarias"
        );
    }
}

/**
 * @class CidadeGlobal
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 2: Sanções econômicas são...
 */
class CidadeGlobal extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "CidadeGlobal",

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
            "UrbanizacaoIndustrial"
        );
    }
}

/**
 * @class PlanejamentoUrbano
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 3: A monocultura pode causar...
 */
class PlanejamentoUrbano extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "PlanejamentoUrbano",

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
            "GrandesCidadesBrasileiras"
        );
    }
}

