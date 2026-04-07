/**
 * @class BaseMenuFases
 * @extends Phaser.Scene
 * @description Classe base para menus de seleção de fases, exibindo título, botões para diferentes quizzes, sistema de estrelas e lupa de acessibilidade.
 */

// Variável global para controle da lupa no menu
let lupaAtiva = false;

class BaseMenuFases extends Phaser.Scene {

      /**
     * @constructor
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} tipoMenu - O título do menu a ser exibido.
     * @param {string} caminhoBt1 - Chave da cena para o botão 1.
     * @param {string} caminhoBt2 - Chave da cena para o botão 2.
     * @param {string} caminhoBt3 - Chave da cena para o botão 3.
     * @param {number} [nPagina] - Número da página (opcional).
     * @description Inicializa o menu base de fases com parâmetros específicos.
     */

    constructor(chaveCena, tipoMenu, caminhoBt1, caminhoBt2, caminhoBt3, nPagina) {
        super(chaveCena);
        this.chaveCena = chaveCena;
        this.tipoMenu = tipoMenu;
        this.caminhoBt1 = caminhoBt1;
        this.caminhoBt2 = caminhoBt2;
        this.caminhoBt3 = caminhoBt3;
        this.nPagina = nPagina;
    }

    preload() {
        this.load.image('bot1', 'assets/botoes/bot-1.png');
        this.load.image('bot2', 'assets/botoes/bot-2.png');
        this.load.image('bot3', 'assets/botoes/bot-3.png');
        this.load.image('lupa', 'assets/mapas/lupa.png');
        this.load.image('estrela', 'assets/estrelas/estrela.png');
        this.load.image('estrela-vazia', 'assets/estrelas/estrela-vazia.png');
    }

    create() {
        const largura = this.cameras.main.width;
        const altura = this.cameras.main.height;

        this.styleText = {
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

        // --- ELEMENTOS E BOTÕES INTERATIVOS ---
        this.tituloText = this.add.text(largura / 2, altura / 10, this.tipoMenu, this.styleText)
            .setOrigin(0.5)
            .setInteractive();

        this.btVoltar = this.add.image(largura / 10 + 10, altura / 10 + 10, 'btvoltar')
            .setScale(0.3)
            .setInteractive();

        const posBt1X = largura / 6;
        const posBt2X = 3 * largura / 6;
        const posBt3X = 5 * largura / 6;
        const posBtsY = altura / 1.75;

        this.bt1 = this.add.image(posBt1X, posBtsY, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(posBt2X, posBtsY, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(posBt3X, posBtsY, 'bot3').setScale(0.8).setInteractive();


        // --- VERIFICAÇÃO DE DESBLOQUEIO ---
        const estrelasF1 = parseInt(localStorage.getItem(this.caminhoBt1)) || 0;
        const estrelasF2 = parseInt(localStorage.getItem(this.caminhoBt2)) || 0;

        const fase2Bloqueada = estrelasF1 < 2;
        const fase3Bloqueada = estrelasF1 < 2 || estrelasF2 < 2;

        const aplicarBloqueio = (botao, posX, posY, bloqueado) => {
            if (bloqueado) {
                botao.setTint(0x555555);
                // O emoji de cadeado foi removido daqui para manter apenas o escurecimento visual
            }
        };

        aplicarBloqueio(this.bt2, posBt2X, posBtsY, fase2Bloqueada);
        aplicarBloqueio(this.bt3, posBt3X, posBtsY, fase3Bloqueada);


        // --- SISTEMA DE ESTRELAS ---
        const desenharEstrelas = (x, y, idFase) => {
            const estrelasGanhas = parseInt(localStorage.getItem(idFase)) || 0;

            const espacamento = 150;
            const inicioX = x - espacamento;
            const posicaoYEstrelas = y - 200;

            for (let i = 0; i < 3; i++) {
                let tipoEstrela = (i < estrelasGanhas) ? 'estrela' : 'estrela-vazia';
                let imagemEstrela = this.add.image(inicioX + (i * espacamento), posicaoYEstrelas, tipoEstrela);

                if (tipoEstrela === 'estrela') {
                    imagemEstrela.setScale(0.08);
                } else {
                    imagemEstrela.setScale(0.6);
                }
            }
        };

        desenharEstrelas(posBt1X, posBtsY, this.caminhoBt1);
        desenharEstrelas(posBt2X, posBtsY, this.caminhoBt2);
        desenharEstrelas(posBt3X, posBtsY, this.caminhoBt3);


        // --- SISTEMA DE LUPA E ZOOM ---
        const configurarZoomLupa = (objeto, escalaOriginal) => {
            objeto.on('pointerover', () => {
                if (lupaAtiva) {
                    objeto.setScale(escalaOriginal * 1.2);
                }
            });
            objeto.on('pointerout', () => {
                objeto.setScale(escalaOriginal);
            });
        };

        configurarZoomLupa(this.bt1, 0.8);
        configurarZoomLupa(this.bt2, 0.8);
        configurarZoomLupa(this.bt3, 0.8);
        configurarZoomLupa(this.btVoltar, 0.3);
        configurarZoomLupa(this.tituloText, 1.0);


        // --- CONTROLE DA LUPA ---
        let botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        botaoLupa.on('pointerdown', () => {
            lupaAtiva = !lupaAtiva;

            if (lupaAtiva) {
                botaoLupa.setAlpha(0.5);
            } else {
                botaoLupa.setAlpha(1);
                this.bt1.setScale(0.8);
                this.bt2.setScale(0.8);
                this.bt3.setScale(0.8);
                this.btVoltar.setScale(0.3);
                this.tituloText.setScale(1.0);
            }
        });


        // --- CLIQUES NOS BOTÕES ---
        this.bt1.on('pointerdown', () => {
            if (!lupaAtiva) {
                this.scene.start(this.caminhoBt1);
            }
        });

        this.bt2.on('pointerdown', () => {
            // Se bloqueada ou lupa ativa, não faz nada
            if (!lupaAtiva && !fase2Bloqueada) {
                this.scene.start(this.caminhoBt2);
            }
        });

        this.bt3.on('pointerdown', () => {
            // Se bloqueada ou lupa ativa, não faz nada
            if (!lupaAtiva && !fase3Bloqueada) {
                this.scene.start(this.caminhoBt3);
            }
        });

        this.btVoltar.on('pointerdown', () => {
            if (!lupaAtiva) {
                if (this.chaveCena === "menuGeoFisica" || this.chaveCena === "menuEspacoUrbano" || this.chaveCena === "menuGeopolitica") {
                    this.scene.start("MenuMaterias1");
                } else {
                    this.scene.start("MenuMaterias2");
                }
            }
        });
    }

    update() {

    }
}