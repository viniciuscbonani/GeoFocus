class WelcomeScene extends Phaser.Scene {
    constructor() {
        super({ key: "WelcomeScene" });
    }

    //Carrega as imagens necessárias
    preload() {
        this.load.image("jogar", "assets/jogar.png");
        this.load.image("resultados", "assets/resultados.png");
        this.load.image("configuracao", "assets/configuracao.png");
        this.load.image("lupa", "assets/lupa.png");
        this.load.image("audio", "assets/audio.png");
        this.load.image("voltar", "assets/voltar.png");
    }

    //Adiciona as imagens
    create() {

        //Define o tamanho do background como a tela inteira
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        // Botão jogar
        const botaoJogar = this.add.image(largura / 2, 120, "jogar") // Adiciona e Define a posição do botão
            .setInteractive() //transforma a imagem em algo clicável
            .setScale(0.5); //Reduz pela metade o tamanho do botão

        botaoJogar.on("pointerdown", () => { 
            this.scene.start('MenuFases'); //Ao clicar em "jogar", é direcionado para o menu de fases
        });

        // Botão resultados
        const botaoResultados = this.add.image(largura / 2, altura / 2, "resultados") // Adiciona e Define a posição do botão
            .setScale(0.5); //Reduz pela metade o tamanho do botão

    
        // Botão configurações
        const botaoConfiguracao = this.add.image(largura / 2, 470, "configuracao") // Adiciona e Define a posição do botão
            .setScale(0.5); //Reduz pela metade o tamanho do botão


        //Botão lupa
        const botaolupa = this.add.image(1225, 50, "lupa") //
          .setScale(0.15); //Reduz o tamanho do botão

        //Botão áudio
        const botaoaudio = this.add.image(1125, 50, "audio") // Adiciona e Define a posição do botão
           .setScale(0.3); //Reduz o tamanho do botão

            //Botão voltar
        const botaovoltar = this.add.image(50, 50, "voltar") // Adiciona e Define a posição do botão
           .setScale(0.7); //Reduz o tamanho do botão
    
    }
}
