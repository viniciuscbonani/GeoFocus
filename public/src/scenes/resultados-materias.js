class ResultadoGeofisica extends BaseResultados {
    constructor() {
        super("ResultadoGeofisica"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "GEOFÍSICA!";
        this.proximaFase = "menuGeoFisica";
    }
}

class ResultadoGeoPolitica extends BaseResultados {
    constructor() {
        super("ResultadoGeoPolitica"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "GEOPOLITICA!";
        this.proximaFase = "menuGeopolitica";
    }
}

class ResultadoMeioAmbiente extends BaseResultados {
    constructor() {
        super("ResultadoMeioAmbiente"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "Meio Ambiente!";
        this.proximaFase = "menuMeioAmbiente";
    }
}

class ResultadoIndustria extends BaseResultados {
    constructor() {
        super("ResultadoIndustria"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "Industria!";
        this.proximaFase = "menuIndustria";
    }
}

class ResultadoEspacoUrbano extends BaseResultados {
    constructor() {
        super("ResultadoEspacoUrbano"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "ESPACO URBANO!";
        this.proximaFase = "menuEspacoUrbano";
    }
}

class ResultadoAgricultura extends BaseResultados {
    constructor() {
        super("ResultadoAgricultura"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "AGRICULTURA!";
        this.proximaFase = "menuAgricultura";
    }
}

