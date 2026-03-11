class BaseQuiz extends Phaser.Scene {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(chaveCena)

        this.perguntaTexto = perguntaTexto
        this.respostasTexto = respostasTexto
        this.respostaCorreta = respostaCorreta
        this.proximaFase = proximaFase
        this.tamanhos = tamanhos
    }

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

    create(){

        this.somCorreto = this.sound.add("somCorreto")
        this.somErro = this.sound.add("somErro")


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

    this.btVoltar = this.add.image(120, 100, 'btvoltar')
         .setScale(0.3)
         .setInteractive()
         .setDepth(10)

    this.btVoltar.on('pointerdown', () => {
        this.scene.start('MenuFases')
})
}
}

verificarResposta(indice, objetos){


    const largura = this.scale.width
    const altura = this.scale.height

    if(indice === this.respostaCorreta){

         this.somCorreto.play()

        this.add.image(largura/2, altura/2, "correto")
            .setDisplaySize(largura, altura)

              // BOTÃO NEXT
        this.btNext = this.add.image(largura - 150, altura - 100, 'btnext')
            .setScale(0.90)
            .setInteractive()
            .setDepth(20)

        this.btNext.on('pointerdown', () => {
            this.scene.start(this.proximaFase)
        })


    }else{

        this.somErro.play()

        this.add.image(largura/2, altura/2, "incorreto")
            .setDisplaySize(largura, altura)

    }
}
}