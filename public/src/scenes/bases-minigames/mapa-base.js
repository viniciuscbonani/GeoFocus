/**
 * @class BaseMapa
 * @extends Phaser.Scene
 * @description Classe base para cenas de mapa interativo.
 */

let lupaMapaAtiva = false;

class BaseMapa extends Phaser.Scene {
    constructor(chaveCena, perguntaTexto, alvoCor, chaveMapa, caminhoArquivo, proximaFase, menuFases) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto; 
        this.alvoCor = alvoCor; 
        this.chaveMapa = chaveMapa; 
        this.caminhoArquivo = caminhoArquivo; 
        this.proximaFase = proximaFase; 
        this.menuFases = menuFases; 
    }

    init(data) {
        // Garante que a lupa comece desativada toda vez que a cena for iniciada
        lupaMapaAtiva = false; 
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0;
        this.chaveFaseInicial = data.chaveFaseInicial || "QuizGeoFisica1";
    }

    preload() {
        this.load.image(this.chaveMapa, this.caminhoArquivo);
        this.load.image("correto", "assets/correto-novo.png");
        this.load.image("incorreto", "assets/incorreto-novo.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.audio("somCorreto", "assets/audio/correto.wav");
        this.load.audio("somErro", "assets/audio/incorreto.wav");
        this.load.image('lupa', 'assets/mapas/lupa.png');
    }

    create() {
        this.errouNestaFase = false;

        this.somCorreto = this.sound.add("somCorreto");
        this.somErro = this.sound.add("somErro");

        const L = this.scale.width; 
        const A = this.scale.height; 

        this.mapa = this.add.image(2 * L / 3 + 100, A / 2, this.chaveMapa).setInteractive();
        this.mapa.enable = true;

        this.texto = this.add.text(L / 10 - 100, A / 2, this.perguntaTexto, {
            fontFamily: 'Montserrat', fontSize: '66px', fontStyle: 'bold',
            color: '#283b94', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }).setOrigin(0, 0.5).setInteractive(); 

        // O texto já podia ser clicado, a funcionalidade é mantida
        this.lerTexto(this.perguntaTexto);
        this.texto.on('pointerdown', () => {
            this.lerTexto(this.perguntaTexto);
        });

        // Feedback restaurado para o tamanho original 1.3
        this.correto = this.add.image(L / 2, A / 2, "correto").setVisible(false).setScale(1.45).setDepth(100);
        this.errado = this.add.image(L / 2, A / 2, "incorreto").setVisible(false).setScale(1.45).setDepth(100);

        this.btVoltar = this.add.image(L/10 + 10, A/10 + 10, 'btvoltar').setScale(0.3).setInteractive();
        
        const configurarZoomLupa = (objeto, escalaOriginal) => {
            objeto.on('pointerover', () => {
                if (lupaMapaAtiva) objeto.setScale(escalaOriginal * 1.2); 
            });
            objeto.on('pointerout', () => {
                objeto.setScale(escalaOriginal); 
            });
        };

        configurarZoomLupa(this.mapa, 1.0); 
        configurarZoomLupa(this.texto, 1.0); 
        configurarZoomLupa(this.btVoltar, 0.3);

        let botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        botaoLupa.on('pointerdown', () => {
             lupaMapaAtiva = !lupaMapaAtiva; 
             if (lupaMapaAtiva) {
                 botaoLupa.setAlpha(0.5); 
             } else {
                 botaoLupa.setAlpha(1); 
                 this.mapa.setScale(1.0);
                 this.texto.setScale(1.0); 
                 this.btVoltar.setScale(0.3);
             }
        });

        this.mapa.on("pointerdown", (pointer) => {
            // Removido 'if (lupaMapaAtiva) return;'
            // Agora o mapa pode ser clicado e avaliado mesmo com a lupa ligada
            if (!this.mapa.enable) return; 

            const xLocal = pointer.x - this.mapa.x + (this.mapa.width * this.mapa.originX);
            const yLocal = pointer.y - this.mapa.y + (this.mapa.height * this.mapa.originY);
            const cor = this.textures.getPixel(xLocal, yLocal, this.chaveMapa);

            if (cor && cor.g > this.alvoCor.min && cor.g < this.alvoCor.max) {
                 this.somCorreto.play();
                 this.mapa.enable = false; 
                 this.correto.setVisible(true);

                 let ganhouNesta = this.errouNestaFase ? 0 : 1;
                 let novoTotal = this.estrelasAcumuladas + ganhouNesta;

                 localStorage.setItem(this.chaveFaseInicial, novoTotal);

                 this.time.delayedCall(1500, () => {
                     lupaMapaAtiva = false; // Desliga a lupa automaticamente ao passar de fase
                     this.scene.start(this.proximaFase, {
                         estrelasAcumuladas: novoTotal,
                         chaveFaseInicial: this.chaveFaseInicial
                     });
                 });

            } else {
                 this.somErro.play();
                 this.errouNestaFase = true; 
                 this.errado.setVisible(true);
                 this.time.delayedCall(1500, () => this.errado.setVisible(false)); 
            }
        });

        this.btVoltar.on('pointerdown', () => {
            // Removido o bloqueio 'if (!lupaMapaAtiva)'. Botão sempre funcional!
            lupaMapaAtiva = false; // Desliga a lupa ao sair para não bugar o menu
            this.scene.start('MenuMaterias1');
        });
    }

    lerTexto(texto){
        speechSynthesis.cancel()
        texto = texto.replace(/\n/g, " ").replace(/\s+/g, " ")
        let fala = new SpeechSynthesisUtterance(texto)
        fala.lang = "pt-BR"
        fala.rate = 1.3
        fala.pitch = 1
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1;
        speechSynthesis.speak(fala)
    }
}