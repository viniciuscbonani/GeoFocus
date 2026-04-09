// Arquivo: resultados-materias.js
// Descrição: Este arquivo contém as classes das cenas de resultados para cada matéria do jogo educacional de geografia.
// Cada cena exibe o resultado do quiz (estrelas conquistadas) e permite ao jogador voltar ao menu da matéria.
// Todas as classes estendem BaseResultados, que fornece a funcionalidade base para exibir resultados.

/**
 * @class ResultadoGeofisica
 * @extends BaseResultados
 * @description Cena de resultado para a primeira fase de Geofísica, exibindo o desempenho e permitindo retorno ao menu.
 */
class ResultadoGeofisica extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da primeira fase de Geofísica.
     */
    constructor() {
        // Chama o construtor da classe pai com a chave da cena
        super("ResultadoGeofisica");
    }

    /**
     * @method init
     * @description Inicializa os dados específicos para o resultado de Geofísica 1.
     * @param {object} data - Dados passados para a cena, incluindo estrelas conquistadas.
     */
    init(data) {
        // Primeiro, permite que a classe pai processe as estrelas
        super.init(data);

        // Define o texto do botão e a próxima cena (menu de Geofísica)
        this.chaveFaseInicial = "GEOFÍSICA 1!";
        this.proximaFase = "menuGeoFisica";
    }
}

/**
 * @class ResultadoGeofisica2
 * @extends BaseResultados
 * @description Cena de resultado para a segunda fase de Geofísica.
 */
class ResultadoGeofisica2 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da segunda fase de Geofísica.
     */
    constructor() {
        super("ResultadoGeofisica2");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "GEOFÍSICA 2!";
        this.proximaFase = "menuGeoFisica";
    }
}

/**
 * @class ResultadoGeofisica3
 * @extends BaseResultados
 * @description Cena de resultado para a terceira fase de Geofísica.
 */
class ResultadoGeofisica3 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da terceira fase de Geofísica.
     */
    constructor() {
        super("ResultadoGeofisica3");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "GEOFÍSICA 3!";
        this.proximaFase = "menuGeoFisica";
    }
}

/**
 * @class ResultadoGeoPolitica
 * @extends BaseResultados
 * @description Cena de resultado para a primeira fase de Geopolítica.
 */
class ResultadoGeoPolitica extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da primeira fase de Geopolítica.
     */
    constructor() {
        super("ResultadoGeoPolitica");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "GEOPOLITICA 1!";
        this.proximaFase = "menuGeopolitica";
    }
}

/**
 * @class ResultadoGeoPolitica2
 * @extends BaseResultados
 * @description Cena de resultado para a segunda fase de Geopolítica.
 */
class ResultadoGeoPolitica2 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da segunda fase de Geopolítica.
     */
    constructor() {
        super("ResultadoGeoPolitica2");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "GEOPOLITICA 2!";
        this.proximaFase = "menuGeopolitica";
    }
}

/**
 * @class ResultadoGeoPolitica3
 * @extends BaseResultados
 * @description Cena de resultado para a terceira fase de Geopolítica.
 */
class ResultadoGeoPolitica3 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da terceira fase de Geopolítica.
     */
    constructor() {
        super("ResultadoGeoPolitica3");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "GEOPOLITICA 3!";
        this.proximaFase = "menuGeopolitica";
    }
}

/**
 * @class ResultadoMeioAmbiente
 * @extends BaseResultados
 * @description Cena de resultado para a primeira fase de Meio Ambiente.
 */
class ResultadoMeioAmbiente extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da primeira fase de Meio Ambiente.
     */
    constructor() {
        super("ResultadoMeioAmbiente");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "Meio Ambiente 1!";
        this.proximaFase = "menuMeioAmbiente";
    }
}

/**
 * @class ResultadoMeioAmbiente2
 * @extends BaseResultados
 * @description Cena de resultado para a segunda fase de Meio Ambiente.
 */
class ResultadoMeioAmbiente2 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da segunda fase de Meio Ambiente.
     */
    constructor() {
        super("ResultadoMeioAmbiente2");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "Meio Ambiente 2!";
        this.proximaFase = "menuMeioAmbiente";
    }
}

/**
 * @class ResultadoMeioAmbiente3
 * @extends BaseResultados
 * @description Cena de resultado para a terceira fase de Meio Ambiente.
 */
class ResultadoMeioAmbiente3 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da terceira fase de Meio Ambiente.
     */
    constructor() {
        super("ResultadoMeioAmbiente3");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "Meio Ambiente 3!";
        this.proximaFase = "menuMeioAmbiente";
    }
}

/**
 * @class ResultadoIndustria
 * @extends BaseResultados
 * @description Cena de resultado para a primeira fase de Indústria.
 */
class ResultadoIndustria extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da primeira fase de Indústria.
     */
    constructor() {
        super("ResultadoIndustria");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "Industria 1!";
        this.proximaFase = "menuIndustria";
    }
}

/**
 * @class ResultadoIndustria2
 * @extends BaseResultados
 * @description Cena de resultado para a segunda fase de Indústria.
 */
class ResultadoIndustria2 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da segunda fase de Indústria.
     */
    constructor() {
        super("ResultadoIndustria2");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "Industria 2!";
        this.proximaFase = "menuIndustria";
    }
}

/**
 * @class ResultadoIndustria3
 * @extends BaseResultados
 * @description Cena de resultado para a terceira fase de Indústria.
 */
class ResultadoIndustria3 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da terceira fase de Indústria.
     */
    constructor() {
        super("ResultadoIndustria3");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "Industria 3!";
        this.proximaFase = "menuIndustria";
    }
}

/**
 * @class ResultadoEspacoUrbano
 * @extends BaseResultados
 * @description Cena de resultado para a primeira fase de Espaço Urbano.
 */
class ResultadoEspacoUrbano extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da primeira fase de Espaço Urbano.
     */
    constructor() {
        super("ResultadoEspacoUrbano");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "ESPACO URBANO 1!";
        this.proximaFase = "menuEspacoUrbano";
    }
}

/**
 * @class ResultadoEspacoUrbano2
 * @extends BaseResultados
 * @description Cena de resultado para a segunda fase de Espaço Urbano.
 */
class ResultadoEspacoUrbano2 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da segunda fase de Espaço Urbano.
     */
    constructor() {
        super("ResultadoEspacoUrbano 2");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "ESPACO URBANO 2!";
        this.proximaFase = "menuEspacoUrbano";
    }
}

/**
 * @class ResultadoEspacoUrbano3
 * @extends BaseResultados
 * @description Cena de resultado para a terceira fase de Espaço Urbano.
 */
class ResultadoEspacoUrbano3 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da terceira fase de Espaço Urbano.
     */
    constructor() {
        super("ResultadoEspacoUrbano 3");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "ESPACO URBANO 3!";
        this.proximaFase = "menuEspacoUrbano";
    }
}

/**
 * @class ResultadoAgricultura
 * @extends BaseResultados
 * @description Cena de resultado para a primeira fase de Agricultura.
 */
class ResultadoAgricultura extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da primeira fase de Agricultura.
     */
    constructor() {
        super("ResultadoAgricultura");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "AGRICULTURA 1!";
        this.proximaFase = "menuAgricultura";
    }
}

/**
 * @class ResultadoAgricultura2
 * @extends BaseResultados
 * @description Cena de resultado para a segunda fase de Agricultura.
 */
class ResultadoAgricultura2 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da segunda fase de Agricultura.
     */
    constructor() {
        super("ResultadoAgricultura2");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "AGRICULTURA 2!";
        this.proximaFase = "menuAgricultura";
    }
}

/**
 * @class ResultadoAgricultura3
 * @extends BaseResultados
 * @description Cena de resultado para a terceira fase de Agricultura.
 */
class ResultadoAgricultura3 extends BaseResultados {
    /**
     * @constructor
     * @description Inicializa a cena de resultado da terceira fase de Agricultura.
     */
    constructor() {
        super("ResultadoAgricultura3");
    }

    init(data) {
        super.init(data);
        this.chaveFaseInicial = "AGRICULTURA 3!";
        this.proximaFase = "menuAgricultura";
    }
}

