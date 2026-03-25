/**
 * @class DesconcentracaoIndustrial
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 1: A desconcentração industrial ocorre quando...
 */
class DesconcentracaoIndustrial extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "DesconcentracaoIndustrial",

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
            "MaiorIndustrializacao"
        );
    }
}

/**
 * @class TerceiraREvolucaoIndustrial
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 2: Sanções econômicas são...
 */
class TerceiraRevolutionIndustrial extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "TerceiraRevolutionIndustrial",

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
            "ContinenteRevolucaoIndustrial"
        );
    }
}

/**
 * @class IndustriaBase
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 3: A monocultura pode causar...
 */
class IndustriaBase extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "IndustriaBase",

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
            "MenorPresenca"
        );
    }
}

