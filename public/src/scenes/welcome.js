/**
 * @class WelcomeScene
 * @extends Phaser.Scene
 * @description Cena inicial do jogo, exibindo botões para jogar e configurações.
 */
class WelcomeScene extends Phaser.Scene {
    /**
     * @constructor
     * @description Inicializa a cena WelcomeScene com a chave da cena.
     */
    constructor() {
        super({ key: "WelcomeScene" });
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões e outros assets necessários.
     */
    //Carrega as imagens necessárias
    preload() {
        this.load.image("jogar", "assets/jogar.png");
        this.load.image("resultados", "assets/resultados.png");
        this.load.image("configuracao", "assets/configuracao.png");
        this.load.image("lupa", "assets/lupa.png");
        this.load.image("voltar", "assets/botoes/btvoltar.png");
        this.load.image("logo", "assets/Logo.png");
    }

    /**
     * @method create
     * @description Cria os elementos da cena, incluindo botões interativos para navegação.
     */
    //Adiciona as imagens
    create() {

        //Define o tamanho do background como a tela inteira
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        // Botão jogar
        const botaoJogar = this.add.image(largura / 2, 2 * altura / 5, "jogar") // Adiciona e define a posição do botão
            .setInteractive() //transforma a imagem em algo clicável
            .setScale(1.0);

        botaoJogar.on("pointerdown", () => {
            this.scene.start('MenuMaterias1'); //Ao clicar em "jogar", é direcionado para o menu de fases
        });

        // Botão resultados
        /*const botaoResultados = this.add.image(largura / 2, altura / 2, "resultados") // Adiciona e Define a posição do botão
            .setScale(1.0); */


        // Botão configurações
        const botaoConfiguracao = this.add.image(largura / 2, 4 * altura / 6, "configuracao")
            .setInteractive() // Adiciona e Define a posição do botão
            .setScale(1.0);

        botaoConfiguracao.on("pointerdown", () => {
            this.scene.start('CenaConfiguracoes'); //Ao clicar em "configurações", é direcionado para a cena de configurações
        })

        const logo = this.add.image(largura / 12, altura / 7, "logo").setScale(0.5); // Adiciona o logo e define a posição


        //Botão lupa
        /*const botaolupa = this.add.image(9*largura/10, altura/10, "lupa") //
          .setScale(0.3); //Reduz o tamanho do botão*/

    }
}
