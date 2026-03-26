/**
 * @class MenuGeopolitica
 * @extends BaseMenuFases
 * @description Menu para as fases de Geopolítica, permitindo seleção de quizzes relacionados ao tema.
 */
class MenuGeopolitica extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Geopolítica com os caminhos para os quizzes.
     */
    constructor() {
        super("menuGeopolitica", "GEOPOLÍTICA", "GuerraFria", "SancoesEconomicas", "Multipolaridade", "SelecionarGeopolitica1", 1)
    }
}

/**
 * @class MenuEspacoUrbano
 * @extends BaseMenuFases
 * @description Menu para as fases de Espaço Urbano, atualmente em desenvolvimento.
 */
class MenuEspacoUrbano extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Espaço Urbano com cenas em desenvolvimento.
     */
    constructor() {
        super("menuEspacoUrbano", "ESPAÇO URBANO", "MobilidadeSustentavel", "CidadeGlobal", "PlanejamentoUrbano",)
    }
}

/**
 * @class MenuGeoFisica
 * @extends BaseMenuFases
 * @description Menu para as fases de Geofísica, permitindo seleção de quizzes relacionados ao tema.
 */
class MenuGeoFisica extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Geofísica com os caminhos para os quizzes.
     */
    constructor() {
        super("menuGeoFisica", "GEOFÍSICA", "ClimaEquatorial", "Desertos", "CorrentesMaritimas", "QuizGeoFisica4", "QuizGeoFisica5")
    }
}

/**
 * @class MenuAgricultura
 * @extends BaseMenuFases
 * @description Menu para as fases de Agricultura, atualmente em desenvolvimento.
 */
class MenuAgricultura extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Agricultura com cenas em desenvolvimento.
     */
    constructor() {
        super("menuAgricultura", "AGRICULTURA", "ReformaAgraria", "ExodoRural", "Monocultura", "EmDesenvolvimento")
    }
}

/**
 * @class MenuIndustria
 * @extends BaseMenuFases
 * @description Menu para as fases de Indústria, atualmente em desenvolvimento.
 */
class MenuIndustria extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Indústria com cenas em desenvolvimento.
     */
    constructor() {
        super("menuIndustria", "INDÚSTRIA", "DesconcentracaoIndustrial", "TerceiraREvolucaoIndustrial", "IndustriaBase",)
    }
}

/**
 * @class MenuMeioAmbiente
 * @extends BaseMenuFases
 * @description Menu para as fases de Meio Ambiente, atualmente em desenvolvimento.
 */
class MenuMeioAmbiente extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Meio Ambiente com cenas em desenvolvimento.
     */
    constructor() {
                super("menuMeioAmbiente", "MEIO AMBIENTE", "Biodiversidade", "MudancasClimaticas", "DesenvolvimentoSustentavel")
    }
}
