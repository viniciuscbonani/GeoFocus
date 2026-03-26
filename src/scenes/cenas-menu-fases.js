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
        super("menuGeopolitica", "GEOPOLÍTICA", "QuizGeopolitica1", "QuizGeopolitica2", "SelecionarGeopolitica3", 1)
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
        super("menuEspacoUrbano", "ESPAÇO URBANO", "QuizEspacoUrbano1", "SelecionarEspacoUrbano2", "EmDesenvolvimento")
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
        super("menuGeoFisica", "GEOFÍSICA", "QuizGeoFisica1", "QuizGeoFisica3", "SelecionarGeoFisica3")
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
        super("menuAgricultura", "AGRICULTURA", "QuizAgricultura1", "QuizAgricultura2", "EmDesenvolvimento")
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
        super("menuIndustria", "INDÚSTRIA", "QuizIndustria1", "EmDesenvolvimento", "EmDesenvolvimento")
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
                super("menuMeioAmbiente", "MEIO AMBIENTE", "QuizMeioAmbiente1", "QuizMeioAmbiente2", "EmDesenvolvimento")
    }
}
