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
            "CenaMacrocefalia"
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
            "CenaEspacoUrbano2"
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
            "CenaEspacoUrbano3"
        );
    }
}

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
            "CenaCerrado"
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
            "CenaAmazonia"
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
            "CenaZonaTropical"
        );
    }
}

/**
 * @class QuizGeoFisica4
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 4: A formação dos biomas depende principalmente de...
 */


/**
 * @class GuerraFria
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class GuerraFria extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "GuerraFria",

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
            "CenaGeopolitica"
        );
    }
}

/**
 * @class SancoesEconomicas
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 2: Sanções econômicas são...
 */
class SancoesEconomicas extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "SancoesEconomicas",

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
            "CenaPreSal"
        );
    }
}

/**
 * @class Multipolaridade
 * @extends BaseQuiz
 * @description Cena do quiz de Geopolítica, pergunta 3: A monocultura pode causar...
 */
class Multipolaridade extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Geopolítica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "Multipolaridade",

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
            "CenaGeoPolitica3"
        );
    }
}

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
            "CenaIndustrial1"
        );
    }
}

/**
 * @class TerceiraREvolucaoIndustrial
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 2: Sanções econômicas são...
 */
class TerceiraREvolucaoIndustrial extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Indústria com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "TerceiraREvolucaoIndustrial",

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
            "CenaIndustrial2"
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
            "CenaIndustrial3"
        );
    }
}

/**
 * @class Biodiversidade
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 1: Quais eram os dois países mais envolvidos na Guerra Fria?
 */
class Biodiversidade extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(
            "Biodiversidade",

            "A BIODIVERSIDADE É \nIMPORTANTE PORQUE: ",

            [
                "MANTÉM EQUILÍBRIO \nECOLÓGICO",
                "REDUZ PRODUÇÃO",
                "AUMENTA \nPOLUIÇÃO",
                "DIMINUI \nRECURSOS"
            ],

            0,

            [
                [650,220],
                [750,130],
                [650,180],
                [800,180],
            ],
            "CenaAguaDoce"
        );
    }
}

/**
 * @class MudancasClimaticas
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 2: Sanções econômicas são...
 */
class MudancasClimaticas extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "MudancasClimaticas",

            "MUDANÇAS CLIMÁTICAS \nINTESIFICAM:",

            [
                "EVENTOS CLIMÁTICOS \nEXTREMOS",
                "ESTABILIDADE \nTÉRMICA",
                "CHUVAS REGULARES",
                "TEMPERATURAS \CONSTANTES"
            ],

            0,

            [
                [600,200],
                [600,180],
                [500,180],
                [650,180]
            ],
            "QuizMeioAmbiente4"
        );
    }
}

/**
 * @class DesenvolvimentoSustentavel
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 3: A monocultura pode causar...
 */
class DesenvolvimentoSustentavel extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Meio Ambiente com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "DesenvolvimentoSustentavel",

            "DESENVOLVIMENTO \nSUSTENTÁVEL EQUILIBRA:",

            [
                "LUCRO APENAS",
                "PRODUÇÃO \nINDUSTRIAL",
                "ECONOMIA \nSOCIEDADE E MEIO \nAMBIENTE",
                "CONSUMO \nELEVADO"
            ],

            2,

            [
                [700,200],
                [600,200],
                [750,250],
                [500,200]
            ],
            "QuizMeioAmbiente5"
        );
    }
}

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
            "CenaRegioes"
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
            "CenaCottonBelt"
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

/**
 * @class producaoEmMassa
 * @extends BaseQuiz
 * @description Cena do quiz de Agricultura, pergunta 3: A monocultura pode causar...
 */
class producaoEmMassa extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "producaoEmMassa",

            "Modelo industrial caracterizado pela \nprodução em massa e \nutilização de esteiras rolantes:",

            [
                "MANUFATURA",
                "TOYOTISMO",
                "FORDISMO",
                "TAYLORISMO"
            ],

            3,

            [
                [700,200],
                [600,200],
                [700,200],
                [600,200]
            ],
            "matopiba"
        );
    }
}

class QuizIndustria4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizIndustria4",

            "Fábricas de roupas, \ncalçados e alimentos são\n exemplos de indústrias de:",

            [
                "Bens de Consumo",
                "Bens de Produção",
                "Bens de Capital",
                "Bens de Base"
            ],

            0,

            [
                [700,200],
                [600,200],
                [700,200],
                [600,200]
            ],
            "ResultadoIndustria"
        );
    }
}
class QuizMeioAmbiente4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente4",

            "O desenvolvimento \nsustentável \nbusca equilibrar:",

            [
                "Apenas o lucro\n econômico",
                "Meio ambiente, \neconomia e \nsociedade",
                "A produção\n industrial e o\n meio ambiente",
                "A preservação \ntotal e a\n produção"
            ],

            1,

            [
                [700,200],
                [600,200],
                [700,200],
                [600,200]
            ],
            "SelecionarMeioAmbiente2"
        );
    }
}

class QuizMeioAmbiente5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente5",

            "Uma das \nprincipais fontes\n de poluição do ar é:",

            [
                "A queima de \ncombustíveis \nfósseis.",
                "O uso de \nenergia solar\n e eólica",
                "A reciclagem \nde resíduos",
                "O plantio\n de árvores"
            ],

            0,

            [
                [700,200],
                [600,200],
                [700,200],
                [600,200]
            ],
            "SelecionarMeioAmbiente3"
        );
    }
}




