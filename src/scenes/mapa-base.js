class BaseMapa extends Phaser.Scene {
    constructor(chaveCena, perguntaTexto, alvoCor, chaveMapa, caminhoArquivo, proximaFase) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto;
        this.alvoCor = alvoCor;
        this.chaveMapa = chaveMapa;       // Ex: "mapa_brasil" ou "mapa_mundo"
        this.caminhoArquivo = caminhoArquivo; // Ex: "assets/mapas/brasil.png"
        this.proximaFase = proximaFase;
    }

    preload() {
        // Carrega o mapa específico desta fase
        this.load.image(this.chaveMapa, this.caminhoArquivo);

        // Assets que se repetem sempre
        this.load.image("correto", "assets/correto-novo.png");
        this.load.image("incorreto", "assets/incorreto.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png')
    }

    create() {
        const L = this.scale.width;
        const A = this.scale.height;

        // Usa a chave dinâmica para criar a imagem
        this.mapa = this.add.image(2 * L / 3, A / 2, this.chaveMapa).setInteractive();
        this.mapa.enable = true;


        // Estilo de texto focado em acessibilidade/baixa visão
        this.add.text(L / 10, A / 2, this.perguntaTexto, {
            fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }).setOrigin(0, 0.5);

         // Feedback visual
        this.correto = this.add.image(L / 2, A / 2, "correto").setVisible(false).setScale(1.3);
        this.errado = this.add.image(L / 2, A / 2, "incorreto").setVisible(false);

        this.btNext = this.add.image(9*L/10, 9*A/10, 'btnext').setScale(0.3).setVisible(false);

        this.mapa.on("pointerdown", (pointer) => {
            if (!this.mapa.enable) return;

            const xLocal = pointer.x - this.mapa.x + (this.mapa.width * this.mapa.originX);
            const yLocal = pointer.y - this.mapa.y + (this.mapa.height * this.mapa.originY);

            // Importante: usar this.chaveMapa aqui para ler o pixel correto
            const cor = this.textures.getPixel(xLocal, yLocal, this.chaveMapa);

            if (cor && cor.g > this.alvoCor.min && cor.g < this.alvoCor.max) {
                this.mapa.enable = false;
                this.correto.setVisible(true);
                console.log("Acertou!");
            } else {
                this.errado.setVisible(true);
                this.time.delayedCall(1500, () => this.errado.setVisible(false));
            }

            this.btNext.setVisible(true).setInteractive()
        });

        this.btVoltar = this.add.image(L/10, A/10, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuFases')
        })

        this.btNext.on('pointerdown', () => {
            this.scene.start(this.proximaFase)
        })





    }
}