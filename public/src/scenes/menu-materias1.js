/**
 * @class MenuMaterias1
 * @extends Phaser.Scene
 * @description Cena do menu de matérias página 1, exibindo opções para Geopolítica, Espaço Urbano e Geofísica.
 */
class MenuMaterias1 extends Phaser.Scene {
    /**
     * @constructor
     * @description Inicializa a cena MenuMaterias1 com a chave da cena.
     */
    constructor () {
        super("MenuMaterias1");
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões e outros assets necessários.
     */
    preload(){
        this.load.image('bot-geopolitica', 'assets/botoes/bt-geopolitica.png');
        this.load.image('bot-geofisica', 'assets/botoes/bt-geofisica.png');
        this.load.image('bot-espaco-urbano', 'assets/botoes/bt-espaco-urbano.png');
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png')
        this.load.image('bolinha-indicadora', 'assets/bolinha-indicadora-materia.png')
    }

    /**
     * @method create
     * @description Cria os elementos do menu, incluindo botões interativos, textos e lógica de navegação.
     */
    create(){
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        this.styleText = {fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }}

        this.add.text(largura/2, altura/10, "MATÉRIAS", this.styleText).setOrigin(0.5);

        this.bt1 = this.add.image(largura/6, altura/2.2, 'bot-geopolitica').setScale(1.1).setInteractive();
        this.bt2 = this.add.image(3*largura/6, altura/2.2, 'bot-espaco-urbano').setScale(1.1).setInteractive();
        this.bt3 = this.add.image(5*largura/6, altura/2.2, 'bot-geofisica').setScale(1.1).setInteractive();

        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();


        this.add.text (largura/6, 1.5*altura/2.2, 'GEOPOLÍTICA', this.styleText).setOrigin(0.5);
        this.add.text (3*largura/6, 1.5*altura/2.2, 'ESPAÇO\nURBANO', this.styleText).setOrigin(0.5);
        this.add.text (5*largura/6, 1.5*altura/2.2, 'GEOFÍSICA', this.styleText).setOrigin(0.5);

        this.bt1.on('pointerdown', ()=>{
            this.scene.start('menuGeopolitica');
        })

        this.bt2.on('pointerdown', ()=>{
            this.scene.start('menuEspacoUrbano');
        })

        this.bt3.on('pointerdown', ()=>{
            this.scene.start('menuGeoFisica');
        })

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene')
        })

        this.btNext = this.add.image(9*largura/10, 9*altura/10, 'btvoltar').setScale(0.4).setFlip(true, false).setInteractive();
        //this.btAnt = this.add.image(1*largura/10, 9*altura/10, 'btnext').setScale(0.9).setFlip(true, false);

        this.add.image(largura/2, 9*altura/10, 'bolinha-indicadora');

        this.btNext.on('pointerdown', () => {
            this.scene.start("MenuMaterias2")
        })

    }

    /**
     * @method update
     * @description Método de atualização da cena (atualmente vazio).
     */
    update(){
        
    }
}