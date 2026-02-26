class Mapa extends Phaser.Scene {
    constructor() {
        super("Mapa");
    }

    preload() {
        this.load.image("mapa", "assets/Mapanovo.jpg");
        this.load.image("coreto", "assets/correto.png");
        this.load.image("incorreto", "assets/incorreto.png");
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

        // Botão voltar (Phaser)
        const voltarBtn = this.add.text(20, 600, "← VOLTAR", {
            fontSize: "28px",
            backgroundColor: "#000",
            padding: { left: 10, right: 10, top: 8, bottom: 8 }
        });

        voltarBtn.setInteractive();
        voltarBtn.on("pointerdown", () => {
            this.scene.stop("Mapa");
            window.stopMapa();
            window.go("fases");
        });
    }
}

// GARANTE que a classe exista globalmente
window.Mapa = Mapa;

update();