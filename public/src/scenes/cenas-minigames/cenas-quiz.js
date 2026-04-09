// Arquivo: cenas-quiz.js
// Descrição: Este arquivo contém as classes das cenas de quiz para o jogo educacional de geografia.
// Cada cena representa uma pergunta de múltipla escolha com quatro opções, onde o jogador deve selecionar a resposta correta.
// Todas as classes estendem BaseQuiz, que fornece a funcionalidade base para interações com quizzes.

/**
 * @class MobilidadeSustentavel
 * @extends BaseQuiz
 * @description Cena do quiz de Espaço Urbano, pergunta 1: Mobilidade sustentável prioriza transporte coletivo e meios não poluentes.
 */
class MobilidadeSustentavel extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        // Chama o construtor da classe pai (BaseQuiz) com os parâmetros:
        // - Chave da cena: "MobilidadeSustentavel"
        // - Texto da pergunta: sobre mobilidade sustentável
        // - Array de respostas: quatro opções de resposta
        // - Índice da resposta correta: 0 (primeira opção)
        // - Array de tamanhos: posições [x,y] para cada botão de resposta
        // - Próxima cena: "CenaMacrocefalia"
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
                [800,250],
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
 * @description Cena do quiz de Espaço Urbano, pergunta 2: Cidade global é aquela com forte influência econômica internacional.
 */
class CidadeGlobal extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        // Parâmetros para o quiz sobre cidade global
        super(
            "CidadeGlobal",

            "CIDADE GLOBAL É AQUELA \nCOM:",

            [
                "FORTE INFLUÊNCIA ECONOMICA \nINTERNACIONAL",
                "ECONOMIA \nRURAL",
                "ISOLAMENTO \nCOMERCIAL",
                "BAIXA \nPOPULAÇÃO",
            ],

            0,

            [
                [800,250],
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
 * @description Cena do quiz de Espaço Urbano, pergunta 3: Planejamento urbano busca organizar o crescimento da cidade.
 */
class PlanejamentoUrbano extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Espaço Urbano com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        // Quiz sobre planejamento urbano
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
                [750,250],
                [700,200],
                [850,200]
            ],
            "CenaEspacoUrbano3"
        );
    }
}

/**
 * @class ClimaEquatorial
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 1: Clima equatorial apresenta alta umidade e temperaturas.
 */
class ClimaEquatorial extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 1 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        // Quiz sobre clima equatorial
        super(
            "ClimaEquatorial",

            "CLIMA EQUATORIAL \n APRESENTA:",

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
                [770,180],
            ],
            "CenaCerrado"
        );
    }
}

/**
 * @class Desertos
 * @extends BaseQuiz
 * @description Cena do quiz de Geofísica, pergunta 2: Desertos são comuns em áreas de alta pressão subtropical.
 */
class Desertos extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 2 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        // Quiz sobre formação de desertos
        super(
            "Desertos",

            "DESERTOS SÃO COMUNS\n EM ÁREAS DE:",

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
 * @description Cena do quiz de Geofísica, pergunta 3: Correntes marítimas frias podem reduzir índices de chuva no litoral.
 */
class CorrentesMaritimas extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Geofísica com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "CorrentesMaritimas",

            "CORRENTES MARÍTIMAS \nFRIAS PODEM:",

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
                [850,180],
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

            "QUAIS ERAM OS DOIS \nPAÍSES MAIS\nENVOLVIDOS NA GUERRA FRIA?",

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
 * @description Cena do quiz de Geopolítica, pergunta 2: Sanções econômicas são medidas punitivas.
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
 * @description Cena do quiz de Geopolítica, pergunta 3: Multipolaridade indica vários centros de poder mundial.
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
                [850,200],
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

            "A DESCONCENTRAÇÃO\nINDUSTRIAL OCORRE \nQUANDO:",

            [
                "A PRODUÇÃO DIMINUI",
                "FÁBRICAS MIGRAM\nPARA NOVAS \nREGIÕES",
                " INDÚSTRIAS\nFECHAM",
                "O CONSUMO\n CAI"
            ],

            1,

            [
                [650,200],
                [800,250],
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
 * @description Cena do quiz de Indústria, pergunta 2: A terceira revolução industrial relaciona-se à tecnologia digital e informática.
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
                [600,250],
                [650,180]
            ],
            "CenaIndustrial2"
        );
    }
}

/**
 * @class IndustriaBase
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta 3: A indústria de base produz insumos para outras indústrias.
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
                [750,200],
                [700,250],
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
 * @description Cena do quiz de Meio Ambiente, pergunta 1: A biodiversidade é importante porque mantém equilíbrio ecológico.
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
                [650,250],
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
 * @description Cena do quiz de Meio Ambiente, pergunta 2: Mudanças climáticas intensificam eventos climáticos extremos.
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
                [600,250],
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
 * @description Cena do quiz de Meio Ambiente, pergunta 3: Desenvolvimento sustentável equilibra economia, sociedade e meio ambiente.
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
 * @description Cena do quiz de Agricultura, pergunta 1: A reforma agrária busca melhor distribuir propriedades rurais.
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
                [650,180],
                [800,250],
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
 * @description Cena do quiz de Agricultura, pergunta 2: Êxodo rural significa migração do campo para a cidade.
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
                [700,250],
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
 * @description Cena do quiz de Agricultura, pergunta 3: A monocultura pode causar desgaste do solo.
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
            "CenaCottonBelt"
        );
    }
}

/**
 * @class producaoEmMassa
 * @extends BaseQuiz
 * @description Cena do quiz de Indústria, pergunta adicional: Modelo industrial pioneiro na utilização de esteiras é o fordismo.
 */
class producaoEmMassa extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "producaoEmMassa",

            "MODELO INDUSTRIAL\n PIONEIRO NA UTILIZAÇÃO\n DE ESTEIRAS:",

            [
                "MANUFATURA",
                "TOYOTISMO",
                "FORDISMO",
                "TAYLORISMO"
            ],

            2,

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

            "FÁBRICAS DE ROUPAS, \nCALÇADOS E ALIMENTOS SÃO\n EXEMPLOS DE INDÚSTRIAS DE:",

            [
                "BENS DE CONSUMO",
                "BENS DE PRODUÇÃO",
                "BENS DE CAPITAL",
                "BENS DE BASE"
            ],

            0,

            [
                [700,200],
                [600,200],
                [700,200],
                [600,200]
            ],
            "ResultadoIndustria3"
        );
    }
}
/**
 * @class QuizMeioAmbiente4
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 4: O desenvolvimento sustentável busca equilibrar meio ambiente, economia e sociedade.
 */
class QuizMeioAmbiente4 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente4",

            "O DESENVOLVIMENTO \nSUSTENTÁVEL \nBUSCA EQUILIBRAR:",

            [
            "APENAS O LUCRO\n ECONÔMICO",
            "MEIO AMBIENTE, \nECONOMIA E \nSOCIEDADE",
            "A PRODUÇÃO\n INDUSTRIAL E O\n MEIO AMBIENTE",
            "PRESERVAÇÃO \nTOTAL E A\n PRODUÇÃO"
            ],

            1,

            [
                [700,200],
                [600,280],
                [700,250],
                [600,230]
            ],
            "SelecionarMeioAmbiente2"
        );
    }
}
/**
 * @class QuizMeioAmbiente5
 * @extends BaseQuiz
 * @description Cena do quiz de Meio Ambiente, pergunta 5: Uma das principais fontes de poluição do ar é a queima de combustíveis fósseis.
 */
class QuizMeioAmbiente5 extends BaseQuiz {

    /**
     * @constructor
     * @description Inicializa o quiz 3 de Agricultura com pergunta e respostas específicas.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos){
        super(
            "QuizMeioAmbiente5",

            "UMA DAS \nPRINCIPAIS FONTES\n DE POLUIÇÃO DO AR É:",

            [
            "A QUEIMA DE \nCOMBUSTÍVEIS \nFÓSSEIS.",
            "O USO DE \nENERGIA SOLAR\n E EÓLICA",
            "A RECICLAGEM \nDE RESÍDUOS",
            "O PLANTIO\n DE ÁRVORES"
            ],

            0,

            [
                [700,250],
                [700,250],
                [700,200],
                [600,200]
            ],
            "SelecionarMeioAmbiente3"
        );
    }
}




