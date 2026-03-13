class EmDesenvolvimento extends Phaser.Scene {
    constructor() {
        super("EmDesenvolvimento")
    }

    preload() {
        this.load.image("btvoltar", 'assets/botoes/btvoltar.png')
    }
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
            this.scene.start('MenuMaterias1')
        })
    }



}