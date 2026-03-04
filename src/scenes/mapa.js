class Mapa extends Phaser.Scene {
    constructor() {
        super("Mapa");
    }

    preload() {
        this.load.image("mapa", "assets/Mapanovo.jpg");
        this.load.image("coreto", "assets/correto.png");
        this.load.image("incorreto", "assets/incorreto.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
    }

    create() {
        const larguraJogo = this.scale.width;
        const alturaJogo = this.scale.height;

        this.mapa = this.add.image(larguraJogo / 2, alturaJogo / 2, "mapa").setScale(1.45, 1.48);
        this.mapa.setInteractive();

        this.resultado = this.add.image(larguraJogo / 2, alturaJogo / 2, "coreto");
        this.resultado.setVisible(false);

        this.errado = this.add.image(larguraJogo / 2, alturaJogo / 2, "incorreto");
        this.errado.setVisible(false);

        this.mapa.on("pointerdown", (pointer) => {
            let x = pointer.x;
            let y = pointer.y;

            if (
                x > 3 * (larguraJogo / 4) - 50 &&
                x < 3 * (larguraJogo / 4) + 50 &&
                y > (alturaJogo / 2) - 50 &&
                y < (alturaJogo / 2) + 50
            ) {
                this.resultado.setVisible(true);
                this.errado.setVisible(false);
            } else {
                this.errado.setVisible(true);
                this.resultado.setVisible(false);
            }
        });

        this.btVoltar = this.add.image(larguraJogo/10, alturaJogo/10, 'btvoltar').setScale(0.2).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuFases')
        })


    }
}

update();