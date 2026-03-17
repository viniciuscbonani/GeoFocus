class BaseResultados extends Phaser.Scene {

    constructor(chaveCena){
        super(chaveCena);
    }

    init(data) {
        // Pega as estrelas que vieram na "mochila" da cena anterior (o mapa)
        if (data && data.estrelasAcumuladas !== undefined) {
            this.estrelasAcumuladas = data.estrelasAcumuladas;
        } else {
            this.estrelasAcumuladas = 0; // Se der erro, garante que não fica undefined
        }

        this.chaveFaseInicial = this.chaveFaseInicial || "MATÉRIA";
        this.proximaFase = this.proximaFase || "MenuMaterias1";
    }

    preload(){
        this.load.image("estrela_acesa", "assets/estrelas/estrela.png");
        this.load.image("estrela_apagada", "assets/estrelas/estrela-vazia.png");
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

        this.add.text(L / 2, A * 0.2, `PARABÉNS! VOCÊ CONCLUIU:\n${this.chaveFaseInicial}`, estiloTexto)
            .setOrigin(0.5);

        // Chama a função das estrelas
        this.criarEstrelas(L / 2, A / 2);

        // Botão para voltar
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
            // Se i for menor que as estrelas ganhadas, acende! Se não, apaga.
            // CORRIGIDO AQUI PARA USAR OS NOMES DO PRELOAD!
            let tipoEstrela = (i < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
            this.add.image(posicoesX[i], yCentral, tipoEstrela).setScale(0.15);
        }
    }
}