/**
 * @fileoverview Cena de configurações do jogo educacional de geografia.
 * Permite ao jogador acessar configurações de áudio e tutorial.
 */

/**
 * @class CenaConfiguracoes
 * @extends Phaser.Scene
 * @description Cena de configurações do jogo, onde o jogador pode ajustar áudio e acessar tutorial.
 */
class CenaConfiguracoes extends Phaser.Scene {

    /**
     * @constructor
     * @description Inicializa a cena de configurações com a chave 'CenaConfiguracoes'.
     */
    constructor() {
        super('CenaConfiguracoes');
    }

    /**
     * @method preload
     * @description Carrega os recursos necessários para a cena, como imagens dos botões.
     */
    preload() {
        // Carrega a imagem do botão voltar
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
    }

    /**
     * @method create
     * @description Cria os elementos visuais da cena: botões para áudio, tutorial e voltar.
     */
    create() {
        // Obtém as dimensões da tela para posicionamento responsivo
        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;

        // Define constantes para tamanhos dos botões
        const larguraBotaoAudio    = 500;
        const larguraBotaoTutorial = 700;
        const alturaBotao          = 160;
        const raio                 = 30; // Raio das bordas arredondadas

        // Calcula posições centrais para os botões
        const posAudioX    = larguraDaTela / 2;
        const posAudioY    = alturaDaTela / 2 - 120;

        const posTutorialX = larguraDaTela / 2;
        const posTutorialY = alturaDaTela / 2 + 120;

        // Define o estilo do texto dos botões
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
        // Cria e posiciona o botão voltar no canto superior esquerdo
        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive();
        // Adiciona evento de clique para voltar à cena de boas-vindas
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene');
        });


        // --- BOTÃO AUDIO ---
        // Cria o fundo gráfico do botão áudio com cor azul e bordas arredondadas
        let bgAudio = this.add.graphics();
        bgAudio.fillStyle(0x283b94, 1); // Cor azul
        bgAudio.fillRoundedRect(
            posAudioX - larguraBotaoAudio / 2, // Posição X inicial
            posAudioY - alturaBotao / 2,       // Posição Y inicial
            larguraBotaoAudio,                 // Largura
            alturaBotao,                       // Altura
            raio                               // Raio das bordas
        );
        // Torna o fundo interativo
        bgAudio.setInteractive(
            new Phaser.Geom.Rectangle(
                posAudioX - larguraBotaoAudio / 2,
                posAudioY - alturaBotao / 2,
                larguraBotaoAudio,
                alturaBotao
            ), Phaser.Geom.Rectangle.Contains
        );

        // Adiciona o texto "ÁUDIO" sobre o botão
        let txtAudio = this.add.text(posAudioX, posAudioY, 'ÁUDIO', quizTextStyle)
            .setOrigin(0.5) // Centraliza o texto
            .setInteractive();

        // Eventos de clique para o fundo e texto do botão áudio
        bgAudio.on('pointerdown', () => {
            this.scene.start('TelaConfiguracoesAudio'); // Navega para cena de configurações de áudio
        });
        txtAudio.on('pointerdown', () => {
            this.scene.start('TelaConfiguracoesAudio'); // Navega para cena de configurações de áudio
        });


        // --- BOTÃO TUTORIAL ---
        // Cria o fundo gráfico do botão tutorial
        let bgTutorial = this.add.graphics();
        bgTutorial.fillStyle(0x283b94, 1); // Mesma cor azul
        bgTutorial.fillRoundedRect(
            posTutorialX - larguraBotaoTutorial / 2,
            posTutorialY - alturaBotao / 2,
            larguraBotaoTutorial,
            alturaBotao,
            raio
        );
        // Torna o fundo interativo
        bgTutorial.setInteractive(
            new Phaser.Geom.Rectangle(
                posTutorialX - larguraBotaoTutorial / 2,
                posTutorialY - alturaBotao / 2,
                larguraBotaoTutorial,
                alturaBotao
            ), Phaser.Geom.Rectangle.Contains
        );

        // Adiciona o texto "TUTORIAL" sobre o botão
        let txtTutorial = this.add.text(posTutorialX, posTutorialY, 'TUTORIAL', quizTextStyle)
            .setOrigin(0.5) // Centraliza o texto
            .setInteractive();

        // Eventos de clique para o fundo e texto do botão tutorial
        bgTutorial.on('pointerdown', () => {
            this.scene.start('CenaTutorial1'); // Navega para cena do tutorial
        });
        txtTutorial.on('pointerdown', () => {
            this.scene.start('CenaTutorial1'); // Navega para cena do tutorial
        });
    }

    /**
     * @method update
     * @description Método de atualização chamado a cada frame. Atualmente vazio pois a cena é estática.
     */
    update() {
        // Método vazio - a cena não possui animações ou lógica de atualização contínua
    }
}