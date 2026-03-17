// setando a classe Quiz Base para as outras cenas de quiz herdarem
/**
 * @class BaseQuiz
 * @extends Phaser.Scene
 * @description Classe base para cenas de quiz, gerenciando perguntas, respostas múltipla escolha e feedback.
 */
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
        // Pega as estrelas acumuladas. Se for a 1ª pergunta da fase, começa com 0.
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0;
        
        // Mantém o nome da PRIMEIRA cena para salvar o progresso sempre na mesma chave
        this.chaveFaseInicial = data.chaveFaseInicial || this.scene.key;
    }

    preload(){
        this.load.image("correto", "assets/correto-novo.png")
        this.load.image("incorreto", "assets/incorreto-novo.png")
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js')
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png')
        this.load.image('btnext', 'assets/botoes/bt-next.png')

        this.load.audio("somCorreto", "assets/audio/correto.wav")
        this.load.audio("somErro", "assets/audio/incorreto.wav")
    }

    create(){
        // Variáveis de controle desta pergunta específica
        this.errouNestaPergunta = false; 
        this.podeClicar = true; 

        this.somCorreto = this.sound.add("somCorreto")
        this.somErro = this.sound.add("somErro")

        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;

        this.Correto = this.add.image(larguraDaTela/2, alturaDaTela/2, "correto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setVisible(false);

        this.incorreto = this.add.image(larguraDaTela/2, alturaDaTela/2, "incorreto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setVisible(false);

        const quizTextStyle = {
            fontFamily: 'Montserrat', 
            fontSize: '60px',
            fontStyle: 'bold',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }
        
        const quizTextStyle2 = {
            fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        this.add.text(960, 200, this.perguntaTexto, quizTextStyle2).setOrigin(0.5)

        const pos = [
            [500,500],
            [1420,500],
            [500,800],
            [1420,800]
        ]
        
        let objetos = []

        for(let i=0;i<4;i++){
            let bg = this.add.graphics()
            bg.fillStyle(0x283b94,1)
            bg.fillRoundedRect(
                pos[i][0] - this.tamanhos[i][0]/2,
                pos[i][1] - this.tamanhos[i][1]/2,
                this.tamanhos[i][0],
                this.tamanhos[i][1],
                30
            )
            
            bg.setInteractive(
                new Phaser.Geom.Rectangle(
                    pos[i][0] - this.tamanhos[i][0]/2,
                    pos[i][1] - this.tamanhos[i][1]/2,
                    this.tamanhos[i][0],
                    this.tamanhos[i][1]
                ),
                Phaser.Geom.Rectangle.Contains
            )
            
            let txt = this.add.text(
                pos[i][0],
                pos[i][1],
                this.respostasTexto[i],
                {
                    ...quizTextStyle,
                    wordWrap: { width: this.tamanhos[i][0] - 60 },
                    fixedWidth: this.tamanhos[i][0] - 60,
                    align: 'center'
                }
            ).setOrigin(0.5)

            objetos.push(bg)
            objetos.push(txt)
        
            bg.on('pointerdown', () => this.verificarResposta(i, objetos))
            txt.setInteractive().on('pointerdown', () => this.verificarResposta(i, objetos))
        }
         
        this.btVoltar = this.add.image(120, 100, 'btvoltar')
             .setScale(0.3)
             .setInteractive()
             .setDepth(10)

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuMaterias1')
        })
    }

    verificarResposta(indice, objetos){
        if (!this.podeClicar) return; 

        const largura = this.scale.width
        const altura = this.scale.height

        if(indice === this.respostaCorreta){
            this.podeClicar = false; 

            this.somCorreto.play()
            this.Correto.setVisible(true)

            // LÓGICA: +1 estrela se acertou direto, 0 se errou antes
            let ganhouNesta = this.errouNestaPergunta ? 0 : 1;
            
            // Soma o ganho atual ao que já tinha acumulado das cenas anteriores
            let novoTotal = this.estrelasAcumuladas + ganhouNesta;

            console.log("✅ ACERTOU! Ganhou nesta: " + ganhouNesta + " | Total acumulado: " + novoTotal);

            // SALVAMENTO: Atualiza o LocalStorage com o total acumulado até aqui
            localStorage.setItem(this.chaveFaseInicial, novoTotal);
            console.log("💾 Salvo no navegador: " + novoTotal + " estrelas para a chave: " + this.chaveFaseInicial);

            this.btNext = this.add.image(largura - 150, altura - 100, 'btnext')
                .setScale(0.90)
                .setInteractive()
                .setDepth(30)

            this.btNext.on('pointerdown', () => {
                // Passa o NOVO total e a chave da fase para a próxima cena
                this.scene.start(this.proximaFase, { 
                    estrelasAcumuladas: novoTotal, 
                    chaveFaseInicial: this.chaveFaseInicial 
                });
            })

        } else {
            this.podeClicar = false; 
            
            // Marcou erro: esta pergunta agora vale 0 estrelas para o acumulado
            this.errouNestaPergunta = true;
            console.log("❌ ERROU! Estrela desta pergunta perdida.");

            this.somErro.play()
            this.incorreto.setVisible(true)

            this.time.delayedCall(1500, () => {
                this.incorreto.setVisible(false);
                this.podeClicar = true; 
            }); 
        }
    }
}