/**
 * @class BaseQuiz
 * @extends Phaser.Scene
 * @description Classe base para cenas de quiz, gerenciando perguntas, respostas múltipla escolha, feedback e acessibilidade (lupa).
 */

// Variável global para controle da lupa no quiz
let lupaQuizAtiva = false;

class BaseQuiz extends Phaser.Scene {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(chaveCena)

        this.perguntaTexto = perguntaTexto
        this.respostasTexto = respostasTexto
        this.respostaCorreta = respostaCorreta
        this.proximaFase = proximaFase
        this.tamanhos = tamanhos
    }

    // --- RECEBE OS DADOS DA CENA ANTERIOR ---
    init(data) {
        // Garante que a lupa comece desativada toda vez que a cena for iniciada
        lupaQuizAtiva = false; 
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0;
        this.chaveFaseInicial = data.chaveFaseInicial || this.scene.key;
    }

    preload(){
        this.load.image("correto", "assets/correto-novo.png")
        this.load.image("incorreto", "assets/incorreto-novo.png")
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js')
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png')
        this.load.audio("somCorreto", "assets/audio/correto.wav")
        this.load.audio("somErro", "assets/audio/incorreto.wav")
        this.load.image('lupa', 'assets/mapas/lupa.png')
    }

    create(){
        this.errouNestaPergunta = false; 
        this.podeClicar = true; 

        this.somCorreto = this.sound.add("somCorreto")
        this.somErro = this.sound.add("somErro")

        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;

        // Adicionado .setInteractive() para bloquear os cliques atrás do feedback
        this.Correto = this.add.image(larguraDaTela/2, alturaDaTela/2, "correto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setInteractive() 
            .setVisible(false);

        // Adicionado .setInteractive() para bloquear os cliques atrás do feedback
        this.incorreto = this.add.image(larguraDaTela/2, alturaDaTela/2, "incorreto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setInteractive() 
            .setVisible(false);

        const quizTextStyle = {
            fontFamily: 'Montserrat', fontSize: '60px', fontStyle: 'bold',
            color: '#ffffff', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }
        
        const quizTextStyle2 = {
            fontFamily: 'Montserrat', fontSize: '66px', fontStyle: 'bold',
            color: '#283b94', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        this.textoPergunta = this.add.text(960, 200, this.perguntaTexto, quizTextStyle2)
            .setOrigin(0.5)
            .setInteractive();

        this.lerTexto(this.perguntaTexto);
        this.textoPergunta.on('pointerdown', () => {
            if (!this.podeClicar) return; // Evita leitura de texto se o feedback estiver na tela
            this.lerTexto(this.perguntaTexto);
        });
            
        const pos = [
            [500,500], [1420,500], [500,800], [1420,800]
        ]
        
        let objetos = []
        this.textosRespostas = []; 

        for(let i=0; i<4; i++){
            let bg = this.add.graphics()
            bg.fillStyle(0x283b94,1)
            bg.fillRoundedRect(
                pos[i][0] - this.tamanhos[i][0]/2, pos[i][1] - this.tamanhos[i][1]/2,
                this.tamanhos[i][0], this.tamanhos[i][1], 30
            )
            
            bg.setInteractive(
                new Phaser.Geom.Rectangle(
                    pos[i][0] - this.tamanhos[i][0]/2, pos[i][1] - this.tamanhos[i][1]/2,
                    this.tamanhos[i][0], this.tamanhos[i][1]
                ), Phaser.Geom.Rectangle.Contains
            )
            
            let txt = this.add.text(pos[i][0], pos[i][1], this.respostasTexto[i], {
                    ...quizTextStyle,
                    wordWrap: { width: this.tamanhos[i][0] - 60 },
                    fixedWidth: this.tamanhos[i][0] - 60, align: 'center'
            }).setOrigin(0.5).setInteractive();

            objetos.push(bg)
            objetos.push(txt)
            this.textosRespostas.push(txt) 
        
            bg.on('pointerdown', () => this.verificarResposta(i, objetos))
            txt.on('pointerdown', () => this.verificarResposta(i, objetos))
            this.configurarZoomLupa(txt, 1.0);
        }
         
        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive().setDepth(10)

        this.btVoltar.on('pointerdown', () => {
            if (!this.podeClicar) return; // Impede voltar enquanto o feedback estiver ativo
            lupaQuizAtiva = false; // Desliga a lupa antes de sair
            speechSynthesis.cancel();
            this.scene.start('MenuMaterias1');
        })

        this.configurarZoomLupa(this.textoPergunta, 1.0);
        this.configurarZoomLupa(this.btVoltar, 0.3);

        this.botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        this.botaoLupa.on('pointerdown', () => {
             if (!this.podeClicar) return; // Bloqueia ativação da lupa durante o feedback
             lupaQuizAtiva = !lupaQuizAtiva; 
             if (lupaQuizAtiva) {
                 this.botaoLupa.setAlpha(0.5);
             } else {
                 this.botaoLupa.setAlpha(1);
                 this.textoPergunta.setScale(1.0);
                 this.btVoltar.setScale(0.3);
                 this.textosRespostas.forEach(texto => texto.setScale(1.0));
             }
        });
    }

    lerTexto(texto){
        speechSynthesis.cancel();
        texto = texto.replace(/\n/g, " ").replace(/\s+/g, " ");
        let fala = new SpeechSynthesisUtterance(texto);
        fala.lang = "pt-BR";
        fala.rate = 1.3;
        fala.pitch = 1;
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1;
        speechSynthesis.speak(fala);
    }

    configurarZoomLupa(objeto, escalaOriginal) {
        objeto.on('pointerover', () => {
            if (lupaQuizAtiva) objeto.setScale(escalaOriginal * 1.2); 
        });
        objeto.on('pointerout', () => {
            objeto.setScale(escalaOriginal); 
        });
    }

    verificarResposta(indice, objetos){
        // Agora os botões de resposta podem ser clicados com a lupa ligada
        if (!this.podeClicar) return; 

        if(indice === this.respostaCorreta){
            this.podeClicar = false; 
            this.somCorreto.play();
            this.Correto.setVisible(true); 

            let ganhouNesta = this.errouNestaPergunta ? 0 : 1;
            let novoTotal = this.estrelasAcumuladas + ganhouNesta;

            localStorage.setItem(this.chaveFaseInicial, novoTotal);

            this.time.delayedCall(1500, () => {
                lupaQuizAtiva = false; // Desliga a lupa ao avançar de fase
                this.scene.start(this.proximaFase, { 
                    estrelasAcumuladas: novoTotal, 
                    chaveFaseInicial: this.chaveFaseInicial 
                });
            });

        } else {
            this.podeClicar = false; 
            this.errouNestaPergunta = true;
            this.somErro.play();
            this.incorreto.setVisible(true);

            this.time.delayedCall(1500, () => {
                this.incorreto.setVisible(false);
                this.podeClicar = true; 
            }); 
        }
    }
}