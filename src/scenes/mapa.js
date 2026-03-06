class Mapa extends Phaser.Scene {
    constructor() {
        super("Mapa");
    }

    preload() {
        this.load.image("mapa", "assets/mapas/mapa-brasil.png");
        this.load.image("coreto", "assets/correto.png");
        this.load.image("incorreto", "assets/incorreto.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');

        // áudios
        this.load.audio("somCorreto", "assets/audio/correto.wav");
        this.load.audio("somErro", "assets/audio/incorreto.wav");
    }

    // Função de áudio para ler textos em voz alta
    lerTexto(texto){

    let fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    fala.rate = 1;
    fala.pitch = 1;
    speechSynthesis.speak(fala);

}


    create() {
        const larguraJogo = this.scale.width;
        const alturaJogo = this.scale.height;


    // criar os sons
        this.somCorreto = this.sound.add("somCorreto");
        this.somErro = this.sound.add("somErro");


        this.mapa = this.add.image(2*larguraJogo / 3, alturaJogo / 2, "mapa").setScale(1).setInteractive();
        this.mapa.enable = true;

        this.pergunta = this.add.text(larguraJogo/10, alturaJogo/2, "QUAL ÁREA \nREPRESENTA O\nDOMÍNIO \nMORFOCLIMÁTICO \nCERRADO?", {fontSize: '80px', fill: "#1f3a93", fontWeight: 'bold'})
        this.lerTexto("Qual área representa o domínio morfoclimático cerrado?");

        this.correto = this.add.image(larguraJogo / 2, alturaJogo / 2, "coreto");
        this.correto.setVisible(false);
        


        this.errado = this.add.image(larguraJogo / 2, alturaJogo / 2, "incorreto");
        this.errado.setVisible(false);
        

        this.mapa.on("pointerdown", (pointer) => {
            if (!this.mapa.enable){return}
            this.mapa.enable = false;
            // Isso ajusta o X e Y caso o mapa não esteja no (0,0)
            const xLocal = pointer.x - this.mapa.x + (this.mapa.width * this.mapa.originX);
            const yLocal = pointer.y - this.mapa.y + (this.mapa.height * this.mapa.originY);

            // 2. Pegar a cor do pixel clicado na textura "mapa"
            const cor = this.textures.getPixel(xLocal, yLocal, "mapa");

            if (cor && cor.g > 162 && cor.g < 170) { 
                this.correto.setVisible(true);
                this.somCorreto.play(); // adiciona o som de correto
                console.log("Acertou o Cerrado!");
                
            } else {
                this.errado.setVisible(true);
                this.somErro.play(); //adiciona o som de incorreto

                console.log("Incorreto");
                
            }
        });

        this.btVoltar = this.add.image(larguraJogo/10, alturaJogo/10, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuFases')
        })

        
    }

    update(){};
}