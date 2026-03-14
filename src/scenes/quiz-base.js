// setando a classe Quiz Base para as outras cenas de quiz herdarem
/**
 * @class BaseQuiz
 * @extends Phaser.Scene
 * @description Classe base para cenas de quiz, gerenciando perguntas, respostas múltipla escolha e feedback.
 */
class BaseQuiz extends Phaser.Scene {

    /**
     * @constructor
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} perguntaTexto - O texto da pergunta a ser exibida.
     * @param {string[]} respostasTexto - Array com os textos das quatro opções de resposta.
     * @param {number} respostaCorreta - Índice da resposta correta (0-3).
     * @param {number[][]} tamanhos - Array de arrays com largura e altura para cada botão de resposta.
     * @param {string} proximaFase - Chave da próxima cena após acerto.
     * @description Inicializa a cena base do quiz com os parâmetros necessários.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(chaveCena)

        this.perguntaTexto = perguntaTexto
        this.respostasTexto = respostasTexto
        this.respostaCorreta = respostaCorreta
        this.proximaFase = proximaFase
        this.tamanhos = tamanhos
    }

    /**
     * @method preload
     * @description Carrega os assets necessários, incluindo imagens de feedback, fontes e áudios.
     */
    // carrega os assets necessários para a base do quiz
    preload(){
        this.load.image("correto", "assets/correto-novo.png")
        this.load.image("incorreto", "assets/incorreto-novo.png")
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js')
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png')
        this.load.image('btnext', 'assets/botoes/bt-next.png')

        //Carrega os áudios
        this.load.audio("somCorreto", "assets/audio/correto.wav")
        this.load.audio("somErro", "assets/audio/incorreto.wav")

        
    }

    /**
     * @method create
     * @description Cria os elementos da cena, incluindo pergunta, botões de resposta interativos e feedback.
     */
    create(){

        // adicionando o som das respostas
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

        // Configurações de estilo para as perguntas e respostas
        const quizTextStyle = {
            fontFamily: 'Montserrat', // Nome exato definido no @font-face
            fontSize: '60px',
            fontStyle: 'bold',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }
        // configurando o estilo da pergunta 
        const quizTextStyle2 = {
            fontFamily: 'Montserrat', // Nome exato definido no @font-face
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
        align: 'center',
        padding: { left: 40, right: 40, top: 30, bottom: 30 }
    };


        // PERGUNTA
        this.add.text(
            960,
            200,
            this.perguntaTexto,
            quizTextStyle2
            ).setOrigin(0.5)

        // POSIÇÕES DAS RESPOSTAS
        const pos = [
            [500,500],
            [1420,500],
            [500,800],
            [1420,800]
        ]
        
        // configurando o retangulo azul atrás da resposta em branco
        let objetos = []

    for(let i=0;i<4;i++){

        let bg = this.add.graphics()

        bg.fillStyle(0x283b94,1)
        
        // deixando a ponta dele redonda
        bg.fillRoundedRect(
            pos[i][0] - this.tamanhos[i][0]/2,
            pos[i][1] - this.tamanhos[i][1]/2,
            this.tamanhos[i][0],
            this.tamanhos[i][1],
            30
        )
        
        // deixando ele interativo e selecionando a largura e altura dele
        bg.setInteractive(
            new Phaser.Geom.Rectangle(
                pos[i][0] - this.tamanhos[i][0]/2,
                pos[i][1] - this.tamanhos[i][1]/2,
                this.tamanhos[i][0],
                this.tamanhos[i][1]
            ),
            Phaser.Geom.Rectangle.Contains
        )
        // configurando o texto da resposta, deixando ele centralizado e com quebra de linha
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
    
    // fazendo com que tanto o retangulo quanto o texto sejam clicáveis e chamem a função de verificar resposta passando o índice da resposta e os objetos para serem desativados depois
    bg.on('pointerdown', () => this.verificarResposta(i, objetos))
    txt.setInteractive().on('pointerdown', () => this.verificarResposta(i, objetos))
     
    // configurando ação do botão voltar
    this.btVoltar = this.add.image(120, 100, 'btvoltar')
         .setScale(0.3)
         .setInteractive()
         .setDepth(10)

    this.btVoltar.on('pointerdown', () => {
        this.scene.start('MenuMaterias1')
})
}
}

    /**
     * @method verificarResposta
     * @param {number} indice - Índice da resposta selecionada (0-3).
     * @param {Phaser.GameObjects.GameObject[]} objetos - Array de objetos gráficos a serem desativados após resposta.
     * @description Verifica se a resposta selecionada é correta, fornece feedback visual e sonoro, e avança para a próxima fase se correto.
     */
    //criando variavel verificar resposta
    verificarResposta(indice, objetos){


    const largura = this.scale.width
    const altura = this.scale.height

    if(indice === this.respostaCorreta){

         this.somCorreto.play()

        this.Correto.setVisible(true)

              // BOTÃO NEXT
        this.btNext = this.add.image(largura - 150, altura - 100, 'btnext')
            .setScale(0.90)
            .setInteractive()
            .setDepth(30)


        this.btNext.on('pointerdown', () => {
            this.scene.start(this.proximaFase)
        })


    }else{
        // fazendo o som de erro tocar 
        this.somErro.play()

        // adicionando a imagem do feedback que a pessoa errou, e configurando para após 5 segundos voltar para o menu de fases
        this.incorreto.setVisible(true)
        this.time.delayedCall(1500, () => this.incorreto.setVisible(false)); 
        }

    }
}
