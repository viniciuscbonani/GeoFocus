// Arquivo: cenas-menu-fases.js
// Descrição: Este arquivo contém as classes dos menus de fases para o jogo educacional de geografia.
// Cada menu permite ao jogador selecionar entre três quizzes relacionados a um tema específico.
// Todas as classes estendem BaseMenuFases, que fornece a funcionalidade base para menus de seleção.

/**
 * @class MenuGeopolitica
 * @extends BaseMenuFases
 * @description Menu para as fases de Geopolítica, permitindo seleção entre os quizzes: Guerra Fria, Sanções Econômicas e Multipolaridade.
 */
class MenuGeopolitica extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Geopolítica com os caminhos para os quizzes.
     */
    constructor() {
        // Chama o construtor da classe pai (BaseMenuFases) com os parâmetros:
        // - Chave da cena: "menuGeopolitica"
        // - Título do menu: "GEOPOLÍTICA"
        // - Primeiro quiz: "GuerraFria"
        // - Segundo quiz: "SancoesEconomicas"
        // - Terceiro quiz: "Multipolaridade"
        super("menuGeopolitica", "GEOPOLÍTICA", "GuerraFria", "SancoesEconomicas", "Multipolaridade",)
    }
}

/**
 * @class MenuEspacoUrbano
 * @extends BaseMenuFases
 * @description Menu para as fases de Espaço Urbano, permitindo seleção entre os quizzes: Mobilidade Sustentável, Cidade Global e Planejamento Urbano.
 */
class MenuEspacoUrbano extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Espaço Urbano com cenas em desenvolvimento.
     */
    constructor() {
        // Menu para quizzes de Espaço Urbano
        super("menuEspacoUrbano", "ESPAÇO URBANO", "MobilidadeSustentavel", "CidadeGlobal", "PlanejamentoUrbano",)
    }
}

/**
 * @class MenuGeoFisica
 * @extends BaseMenuFases
 * @description Menu para as fases de Geofísica, permitindo seleção entre os quizzes: Clima Equatorial, Desertos e Correntes Marítimas.
 */
class MenuGeoFisica extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Geofísica com os caminhos para os quizzes.
     */
    constructor() {
        // Menu para quizzes de Geofísica
        super("menuGeoFisica", "GEOFÍSICA", "ClimaEquatorial", "Desertos", "CorrentesMaritimas",)
    }
}

/**
 * @class MenuAgricultura
 * @extends BaseMenuFases
 * @description Menu para as fases de Agricultura, permitindo seleção entre os quizzes: Reforma Agrária, Êxodo Rural e Produção em Massa.
 */
class MenuAgricultura extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Agricultura com cenas em desenvolvimento.
     */
    constructor() {
        // Menu para quizzes de Agricultura
        super("menuAgricultura", "AGRICULTURA", "ReformaAgraria", "ExodoRural", "producaoEmMassa")
    }
}

/**
 * @class MenuIndustria
 * @extends BaseMenuFases
 * @description Menu para as fases de Indústria, permitindo seleção entre os quizzes: Desconcentração Industrial, Terceira Revolução Industrial e Indústria de Base.
 */
class MenuIndustria extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Indústria com cenas em desenvolvimento.
     */
    constructor() {
        // Menu para quizzes de Indústria
        super("menuIndustria", "INDÚSTRIA", "DesconcentracaoIndustrial", "TerceiraREvolucaoIndustrial", "IndustriaBase",)
    }
}

/**
 * @class MenuMeioAmbiente
 * @extends BaseMenuFases
 * @description Menu para as fases de Meio Ambiente, permitindo seleção entre os quizzes: Biodiversidade, Mudanças Climáticas e Desenvolvimento Sustentável.
 */
class MenuMeioAmbiente extends BaseMenuFases {
    /**
     * @constructor
     * @description Inicializa o menu de Meio Ambiente com cenas em desenvolvimento.
     */
    constructor() {
        // Menu para quizzes de Meio Ambiente
        super("menuMeioAmbiente", "MEIO AMBIENTE", "Biodiversidade", "MudancasClimaticas", "DesenvolvimentoSustentavel")
    }
}
