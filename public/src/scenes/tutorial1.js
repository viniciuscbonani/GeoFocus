/**
 * @class CenaTutorial1
 * @extends Phaser.Scene
 * @description Cena de tutorial adaptada para o layout de acessibilidade e bloqueio de fases.
 */
class CenaTutorial1 extends Phaser.Scene {
    constructor() {
        super('CenaTutorial1');
    }

    preload() {
        // Carrega todos os recursos necessários antes de exibir a cena.
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('lupaIcon', 'assets/lupa.png');
        this.load.image('botaoFase', 'assets/tutorial-botao-fase.png');
        this.load.image('bolinha-indicadora', 'assets/bolinha-indicadora-materia.png');
    }

    create() {
        // --- CÁLCULO DE DIMENSÕES ---
        // Usa largura e altura da tela para posicionar elementos de forma responsiva.
        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;
        const centerX = larguraDaTela / 2;
        const centerY = alturaDaTela / 2;

        // Configurações visuais reutilizáveis
        const azulCor = 0x283b94;
        const raioBorda = 40;

        const textStyle = {
            fontFamily: 'Montserrat',
            fontSize: '44px',
            fill: '#ffffff',
            fontWeight: 'bold',
            align: 'center',
            wordWrap: { width: 600 }
        };

        // --- BOTÃO VOLTAR ---
        // Botão de navegação para retornar à tela inicial.
        this.btVoltar = this.add.image(larguraDaTela * 0.05, alturaDaTela * 0.1, 'btvoltar')
            .setScale(0.3)
            .setInteractive();
            
        this.btVoltar.on('pointerdown', () => this.scene.start('WelcomeScene'));

        // --- BLOCO DE INSTRUÇÃO DA LUPA ---
        // Adiciona o ícone da lupa ao lado esquerdo.
        this.add.image(centerX - 350, centerY - 300, 'lupaIcon').setScale(0.4);

        // Caixa azul com cantos arredondados para o texto explicativo.
        const graphicsSup = this.add.graphics();
        graphicsSup.fillStyle(azulCor, 1);
        // fillRoundedRect(x, y, largura, altura, raio)
        graphicsSup.fillRoundedRect(centerX - 100, centerY - 400, 750, 200, raioBorda);

        // Texto principal que explica a função da lupa.
        this.add.text(centerX + 275, centerY - 300, 'AUMENTA OS TEXTOS E IMAGENS', textStyle)
            .setOrigin(0.5);

        // --- BLOCO DE BLOQUEIO DE FASE ---
        // Adiciona o ícone do botão de fase/estrelas na esquerda.
        this.add.image(centerX - 350, centerY + 60, 'botaoFase').setScale(0.8);

        // Caixa azul inferior para o texto de desbloqueio da fase.
        const graphicsInf = this.add.graphics();
        graphicsInf.fillStyle(azulCor, 1);
        graphicsInf.fillRoundedRect(centerX - 100, centerY - 90, 750, 300, raioBorda);

        // Texto que informa o jogador sobre o bloqueio da fase.
        const textStyleMenor = { ...textStyle, fontSize: '38px' };
        this.add.text(centerX + 275, centerY + 60,
            'FASE BLOQUEADA.\nPARA DESBLOQUEAR É\nNECESSÁRIO OBTER 2 OU MAIS\nESTRELAS NA FASE ANTERIOR',
            textStyleMenor
        ).setOrigin(0.5);

        // --- INDICADOR DE PÁGINA ---
        // Mostra um ponto na parte inferior central para indicar a página atual.
        this.add.image(centerX, 9 * alturaDaTela / 10, 'bolinha-indicadora');

        // --- BOTÃO PRÓXIMO ---
        // Botão que leva para a próxima cena do tutorial.
        this.btNext = this.add.image(9 * larguraDaTela / 10, 9 * alturaDaTela / 10, 'btvoltar')
            .setScale(0.4)
            .setFlip(true, false)
            .setInteractive();

        this.btNext.on('pointerdown', () => this.scene.start('CenaTutorial2'));
    }
}