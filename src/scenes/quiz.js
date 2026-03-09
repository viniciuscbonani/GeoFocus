class Quiz extends Phaser.Scene {
    constructor() {
        super("Quiz");
    }

    preload(){
        this.load.image("correto", "assets/correto.png");
        this.load.image("incorreto", "assets/incorreto.png");
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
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


    create(){
        const larguraJogo = this.scale.width;
        const alturaJogo = this.scale.height;

        //cria os sons
        this.somCorreto = this.sound.add("somCorreto");
        this.somErro = this.sound.add("somErro");


        this.resultado = this.add.image(larguraJogo / 2, alturaJogo / 2, "coreto");
        this.resultado.setVisible(false);

        this.errado = this.add.image(larguraJogo / 2, alturaJogo / 2, "incorreto");
        this.errado.setVisible(false);

        let bgquiz = this.add.graphics();
        bgquiz.fillStyle(0x283b94, 1);
        bgquiz.fillRoundedRect(175, 435, 650, 130, 30);
        
        bgquiz.setInteractive(
            new Phaser.Geom.Rectangle(175, 435, 650, 130),
            Phaser.Geom.Rectangle.Contains
        )

        let bgquiz2 = this.add.graphics();
        bgquiz2.fillStyle(0x283b94, 1);
        bgquiz2.fillRoundedRect(1045, 435, 750, 130, 30);
        bgquiz2.setInteractive(new Phaser.Geom.Rectangle(1045, 435, 750, 130), Phaser.Geom.Rectangle.Contains);

        let bgquiz3 = this.add.graphics();
        bgquiz3.fillStyle(0x283b94, 1);
        bgquiz3.fillRoundedRect(175, 710, 650, 180, 30);
        bgquiz3.setInteractive(new Phaser.Geom.Rectangle(175, 710, 650, 180), Phaser.Geom.Rectangle.Contains);

        let bgquiz4 = this.add.graphics();
        bgquiz4.fillStyle(0x283b94, 1);
        bgquiz4.fillRoundedRect(1020, 710, 800, 180, 30);
        bgquiz4.setInteractive(new Phaser.Geom.Rectangle(1020, 710, 800, 180), Phaser.Geom.Rectangle.Contains);

    const quizTextStyle = {
        fontFamily: 'Montserrat', // Nome exato definido no @font-face
        fontSize: '66px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 2,
        fontWeight: '600',
        align: 'center',
        padding: { left: 40, right: 40, top: 30, bottom: 30 }
    };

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

        let answer1 = this.add.text(500, 500, 'ISRAEL E CHINA', quizTextStyle).setOrigin(0.5).setInteractive();

        let answer2 = this.add.text(1420, 500, 'TURQUIA E GRÉCIA', quizTextStyle).setOrigin(0.5).setInteractive();

        let answer3 = this.add.text(500, 800, 'REINO UNIDO E\n FRANÇA', quizTextStyle).setOrigin(0.5).setInteractive();

        let answer4 = this.add.text(1420, 800, 'ESTADOS UNIDOS E\n UNIÃO SOVIÉTICA', quizTextStyle).setOrigin(0.5).setInteractive();

        let pergunta = this.add.text(950, 200, 'QUAIS ERAM OS DOIS PAÍSES MAIS \n ENVOLVIDOS NA GUERRA FRIA?', quizTextStyle2).setOrigin(0.5);
        this.lerTexto("Quais eram os dois países mais envolvidos na Guerra Fria?");

        let respostas = [bgquiz, bgquiz2, bgquiz3, bgquiz4, answer1, answer2, answer3, answer4];

        answer1.on('pointerdown', () => {
            respostas.forEach(obj => obj.destroy());
            this.somErro.play();
            this.add.image(960, 540, 'incorreto');
        });

        answer2.on('pointerdown', () => {
            respostas.forEach(obj => obj.destroy());
            this.somErro.play();
            this.add.image(960, 540, 'incorreto');
        });

        answer3.on('pointerdown', () => {
            respostas.forEach(obj => obj.destroy());
            this.somErro.play();
            this.add.image(960, 540, 'incorreto');
        });

        answer4.on('pointerdown', () => {
            respostas.forEach(obj => obj.destroy());
            this.somCorreto.play();
            this.add.image(960, 540, 'correto');
        });

        this.btVoltar = this.add.image(larguraJogo/10, alturaJogo/10, 'btvoltar').setScale(0.3).setInteractive();

         this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuMaterias')
        })
    }

    update(){}
}

window.quiz = Quiz;