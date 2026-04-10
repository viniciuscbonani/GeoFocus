/**
 * @class CenaTutorial2
 * @extends Phaser.Scene
 * @description Cena de tutorial adaptada para o layout de acessibilidade e bloqueio de fases.
 */
class CenaTutorial2 extends Phaser.Scene {
    constructor() {
        super('CenaTutorial2');
    }

    preload() {
        // Carrega todos os recursos gráficos usados nesta cena antes da criação da cena.
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('fase-mapa', 'assets/mapas/mapa-tutorial-mapa.png');
        this.load.image('fase-selecionar', 'assets/mapas/mapa-tutorial-selecionar.png');
        this.load.image('bolinha-indicadora', 'assets/bolinha-indicadora-materia.png');
    }

    create() {
        // --- CÁLCULO DE DIMENSÕES ---
        // Obtém a largura e altura da tela para posicionar elementos de forma responsiva.
        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;
        const centerX = larguraDaTela / 2;
        const centerY = alturaDaTela / 2;

        // Configurações visuais reutilizáveis
        const azulCor = 0x283b94;
        const raioBorda = 40;

        const textStyle = {
            fontFamily: 'Montserrat',
            fontSize: '40px',
            fill: '#ffffff',
            fontWeight: 'bold',
            align: 'center',
            wordWrap: { width: 600 }
        };

        // --- BOTÃO VOLTAR ---
        // Botão de navegação que volta para a tela inicial do jogo.
        this.btVoltar = this.add.image(larguraDaTela * 0.05, alturaDaTela * 0.1, 'btvoltar')
            .setScale(0.3)
            .setInteractive();
        this.btVoltar.on('pointerdown', () => this.scene.start('WelcomeScene'));

        // --- BLOCO DE INSTRUÇÃO DA FASE DO MAPA ---
        // Adiciona a imagem ilustrativa dO MAPA 1 no lado esquerdo.
        this.add.image(centerX - 350, centerY - 300, 'fase-mapa').setScale(0.7);

        // Caixa azul para o texto explicativo superior.
        const graphicsSup = this.add.graphics();
        graphicsSup.fillStyle(azulCor, 1);
        // fillRoundedRect(x, y, largura, altura, raio)
        graphicsSup.fillRoundedRect(centerX - 100, centerY - 420, 750, 250, raioBorda);

        // Texto que explica o clique dentro do mapa.
        this.add.text(centerX + 275, centerY - 300,
            'CLIQUE NA REGIÃO DO MAPA\n QUE RESPONDE À PERGUNTA',
            textStyle
        ).setOrigin(0.5);

        // --- BLOCO DE INSTRUÇÃO DA FASE DE SELEÇÃO ---
        // Adiciona o MAPA 2 no lado esquerdo.
        this.add.image(centerX - 350, centerY + 90, 'fase-selecionar').setScale(0.7);

        // Caixa azul para o texto explicativo inferior.
        const graphicsInf = this.add.graphics();
        graphicsInf.fillStyle(azulCor, 1);
        graphicsInf.fillRoundedRect(centerX - 100, centerY - 60, 750, 300, raioBorda);
        
        // Texto que explica o jogo de seleção.
        this.add.text(centerX + 275, centerY + 90,
            'SELECIONE A ALTERNATIVA E, EM\nSEGUIDA, A REGIÃO\nCORRESPONDENTE NO MAPA.', textStyle)
            .setOrigin(0.5);

        // --- INDICADOR DE PÁGINA ---
        // Mostra a bolinha indicadora na parte inferior central da tela.
        this.add.image(centerX, 9 * alturaDaTela / 10, 'bolinha-indicadora').setFlip(true, false);

        // --- BOTÃO PRÓXIMO ---
        // Botão que avança para a cena anterior do tutorial (CenaTutorial1).
        this.btAnt = this.add.image(larguraDaTela / 10, 9 * alturaDaTela / 10, 'btvoltar')
            .setScale(0.4)
            .setFlip(false, false)
            .setInteractive();

        this.btAnt.on('pointerdown', () => this.scene.start('CenaTutorial1'));
    }
}