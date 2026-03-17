class ResultadoGeofisica extends BaseResultados {
    constructor() {
        super("ResultadoGeofisica"); // Só precisamos da chave da cena aqui
    }

    init(data) {
        // 1. Deixa a classe pai (BaseResultados) pegar as estrelas primeiro
        super.init(data); 

        // 2. Define o texto e o destino do botão APENAS para Geofísica
        this.chaveFaseInicial = "GEOFÍSICA!";
        this.proximaFase = "MenuMaterias1";
    }
}