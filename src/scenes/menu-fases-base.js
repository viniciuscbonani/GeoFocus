/**
 * @class BaseMenuFases
 * @extends Phaser.Scene
 * @description Classe base para menus de seleção de fases, exibindo título e botões para diferentes quizzes.
 */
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
        this.chaveCena = chaveCena
        this.tipoMenu = tipoMenu;
        this.caminhoBt1 = caminhoBt1;
        this.caminhoBt2 = caminhoBt2;
        this.caminhoBt3 = caminhoBt3;
        this.nPagina = nPagina;
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões.
     */
    preload() {
        this.load.image('bot1', 'assets/botoes/bot-1.png');
        this.load.image('bot2', 'assets/botoes/bot-2.png');
        this.load.image('bot3', 'assets/botoes/bot-3.png');
    }

    /**
     * @method create
     * @description Cria os elementos do menu, incluindo texto do título, botões interativos e lógica de navegação.
     */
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
        }

        this.add.text(largura / 2, altura / 10, this.tipoMenu, this.styleText).setOrigin(0.5);

        this.btVoltar = this.add.image(largura / 10, altura / 10, 'btvoltar').setScale(0.3).setInteractive();

        this.bt1 = this.add.image(largura / 6, altura / 2, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(3 * largura / 6, altura / 2, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(5 * largura / 6, altura / 2, 'bot3').setScale(0.8).setInteractive();

        this.bt1.on('pointerdown', () => {
            this.scene.start(this.caminhoBt1);
        })

        this.bt2.on('pointerdown', () => {
            this.scene.start(this.caminhoBt2);
        })

        this.bt3.on('pointerdown', () => {
            this.scene.start(this.caminhoBt3)
        })

        this.btVoltar.on('pointerdown', () => {
            if (this.chaveCena === "menuGeoFisica" || this.chaveCena === "menuEspacoUrbano" || this.chaveCena === "menuGeopolitica") {
                this.scene.start("MenuMaterias1")
            }
            else {
                this.scene.start("MenuMaterias2")
            }
        })
    }

    /**
     * @method update
     * @description Método de atualização da cena (atualmente vazio).
     */
    update() {

    }
}