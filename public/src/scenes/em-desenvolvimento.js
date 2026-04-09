// Cena usada para indicar que uma funcionalidade ou fase está em desenvolvimento, com um botão para retornar ao menu principal.

/**
 * @class EmDesenvolvimento
 * @extends Phaser.Scene
 * @description Cena placeholder para funcionalidades em desenvolvimento, exibindo uma mensagem e botão de voltar.
 */
class EmDesenvolvimento extends Phaser.Scene {
    /**
     * @constructor
     * @description Inicializa a cena EmDesenvolvimento com a chave da cena.
     */
    constructor() {
        super("EmDesenvolvimento")
    }

    /**
     * @method preload
     * @description Carrega os assets necessários para a cena, como imagens de botões.
     */
    preload() {
        this.load.image("btvoltar", 'assets/botoes/btvoltar.png')
    }

    /**
     * @method create
     * @description Cria os elementos visuais da cena, incluindo texto e botão de voltar.
     */
    create() {
        const largura = this.cameras.main.width;
        const altura = this.cameras.main.height;
        this.styleText = {
            fontFamily: 'Montserrat',
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }
        this.add.text(largura / 2, altura / 2, "EM DESENVOLVIMENTO", this.styleText)

        // Botão de Voltar ao menu
        this.btVoltar = this.add.image(largura / 10, altura / 10, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene')
        })
    }



}