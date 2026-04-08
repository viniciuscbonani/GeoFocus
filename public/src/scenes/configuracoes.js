/**
 * @class CenaConfiguracoes
 * @extends Phaser.Scene
 * @description Cena de configurações do jogo.
 */

class CenaConfiguracoes extends Phaser.Scene {

    constructor() {
        super('CenaConfiguracoes');
    }

    preload() {
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
    }

    create() {
        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;

        const larguraBotaoAudio    = 500;
        const larguraBotaoTutorial = 700;
        const alturaBotao          = 160;
        const raio                 = 30;

        const posAudioX    = larguraDaTela / 2;
        const posAudioY    = alturaDaTela / 2 - 120;

        const posTutorialX = larguraDaTela / 2;
        const posTutorialY = alturaDaTela / 2 + 120;

        const quizTextStyle = {
            fontFamily: 'Montserrat',
            fontSize: '90px',
            fontStyle: 'bold',
            color: '#ffffff',
            fontWeight: '700',
            align: 'center',
            padding: { left: 40, right: 40, top: 20, bottom: 20 }
        };


        // --- BOTÃO VOLTAR ---
        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene');
        });


        // --- BOTÃO AUDIO ---
        let bgAudio = this.add.graphics();
        bgAudio.fillStyle(0x283b94, 1);
        bgAudio.fillRoundedRect(
            posAudioX - larguraBotaoAudio / 2,
            posAudioY - alturaBotao / 2,
            larguraBotaoAudio,
            alturaBotao,
            raio
        );
        bgAudio.setInteractive(
            new Phaser.Geom.Rectangle(
                posAudioX - larguraBotaoAudio / 2,
                posAudioY - alturaBotao / 2,
                larguraBotaoAudio,
                alturaBotao
            ), Phaser.Geom.Rectangle.Contains
        );

        let txtAudio = this.add.text(posAudioX, posAudioY, 'AUDIO', quizTextStyle)
            .setOrigin(0.5)
            .setInteractive();

        bgAudio.on('pointerdown', () => {
            this.scene.start('TelaConfiguracoesAudio'); 
        });
        txtAudio.on('pointerdown', () => {
            this.scene.start('TelaConfiguracoesAudio'); 
        });


        // --- BOTÃO TUTORIAL ---
        let bgTutorial = this.add.graphics();
        bgTutorial.fillStyle(0x283b94, 1);
        bgTutorial.fillRoundedRect(
            posTutorialX - larguraBotaoTutorial / 2,
            posTutorialY - alturaBotao / 2,
            larguraBotaoTutorial,
            alturaBotao,
            raio
        );
        bgTutorial.setInteractive(
            new Phaser.Geom.Rectangle(
                posTutorialX - larguraBotaoTutorial / 2,
                posTutorialY - alturaBotao / 2,
                larguraBotaoTutorial,
                alturaBotao
            ), Phaser.Geom.Rectangle.Contains
        );

        let txtTutorial = this.add.text(posTutorialX, posTutorialY, 'TUTORIAL', quizTextStyle)
            .setOrigin(0.5)
            .setInteractive();

        bgTutorial.on('pointerdown', () => {
            this.scene.start('TelaTutorial'); 
        });
        txtTutorial.on('pointerdown', () => {
            this.scene.start('TelaTutorial'); 
        });
    }

    update() {

    }
}