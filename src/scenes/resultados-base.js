class BaseResultados extends Phaser.Scene {

    constructor(chaveCena){
        super(chaveCena);
    }

    init(data) {
        // Pega as estrelas que vieram na "mochila" da cena anterior (o mapa ou quiz)
        if (data && data.estrelasAcumuladas !== undefined) {
            this.estrelasAcumuladas = data.estrelasAcumuladas;
        } else {
            this.estrelasAcumuladas = 0; // Se der erro, garante que não fica undefined
        }

        // Garante que pega o nome da fase correto, senão usa "MATÉRIA" como fallback
        this.chaveFaseInicial = (data && data.chaveFaseInicial) ? data.chaveFaseInicial : "MATÉRIA";
        
        // Define a fase de destino ao clicar em avançar
        this.proximaFase = "MenuMaterias1";
    }

    preload(){
        this.load.image("estrela", "assets/estrelas/estrela.png");
        this.load.image("estrela-vazia", "assets/estrelas/estrela-vazia.png");
        this.load.image('btNext', 'assets/botoes/bt-next.png'); 
    }

    create() {
        const L = this.scale.width;
        const A = this.scale.height;

        const estiloTexto = {
            fontFamily: 'Montserrat',
            fontSize: '80px',
            fontStyle: 'bold',
            color: '#283b94',
            align: 'center'
        };

        // Texto de Parabéns com o nome da fase que o jogador acabou de concluir
        this.add.text(L / 2, A * 0.2, `PARABÉNS! VOCÊ CONCLUIU:\n${this.chaveFaseInicial}`, estiloTexto)
            .setOrigin(0.5);

        // Chama a função das estrelas
        this.criarEstrelas(L / 2, A / 2);

        // Botão para voltar/avançar para o menu
        this.add.image(L / 2, A * 0.8, 'btNext')
            .setInteractive()
            .setScale(0.8)
            .on('pointerdown', () => {
                this.scene.start(this.proximaFase);
            });
    }

    criarEstrelas(xCentral, yCentral) {
        const espacamento = 300; 
        const posicoesX = [xCentral - espacamento, xCentral, xCentral + espacamento];

        for (let i = 0; i < 3; i++) {
            if (i < this.estrelasAcumuladas) {
                // ESTRELA GANHADA (Amarela)
                // Forçamos o tamanho dela para 200x200 pixels
                this.add.image(posicoesX[i], yCentral, "estrela").setDisplaySize(200, 200);
            } else {
                // ESTRELA VAZIA (Cinza)
                // Forçamos um tamanho MAIOR (235x235) para compensar a borda transparente da imagem original
                this.add.image(posicoesX[i], yCentral, "estrela-vazia").setDisplaySize(235, 235);
            }
        }
    }
}