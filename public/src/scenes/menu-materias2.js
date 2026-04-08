/**
 * @class MenuMaterias2
 * @extends Phaser.Scene
 * @description Cena do menu de matérias página 2, exibindo opções para Agricultura, Indústria e Meio Ambiente.
 */
class MenuMaterias2 extends Phaser.Scene {
    /**
     * @constructor
     * @description Inicializa a cena MenuMaterias2 com a chave da cena.
     */
    constructor () {
        super("MenuMaterias2");
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões e outros assets necessários.
     */
    preload(){
        this.load.image('bot-agrario', 'assets/botoes/bt-agrario.png');
        this.load.image('bot-industrial', 'assets/botoes/bt-industrial.png');
        this.load.image('bot-meio-ambiente', 'assets/botoes/bt-meio-ambiente.png');
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png')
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

        this.bt1 = this.add.image(largura/6, altura/2.2, 'bot-agrario').setScale(1.1).setInteractive();
        this.bt2 = this.add.image(3*largura/6, altura/2.2, 'bot-industrial').setScale(1.1).setInteractive();
        this.bt3 = this.add.image(5*largura/6, altura/2.2, 'bot-meio-ambiente').setScale(1.1).setInteractive();

        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();

        this.add.text (largura/6, 1.5*altura/2.2, 'AGRICULTURA', this.styleText).setOrigin(0.5);
        this.add.text (3*largura/6, 1.5*altura/2.2, 'INDÚSTRIA', this.styleText).setOrigin(0.5);
        this.add.text (5*largura/6, 1.5*altura/2.2, 'MEIO\nAMBIENTE', this.styleText).setOrigin(0.5);

        this.bt1.on('pointerdown', ()=>{
            this.scene.start('menuAgricultura');
        })

        this.bt2.on('pointerdown', ()=>{
            this.scene.start('menuIndustria');
        })

        this.bt3.on('pointerdown', ()=>{
            this.scene.start('menuMeioAmbiente');
        })

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene')
        })

        //this.btNext = this.add.image(9*largura/10, 9*altura/10, 'btnext').setScale(0.9);
        this.btAnt = this.add.image(1*largura/10, 9*altura/10, 'btvoltar').setScale(0.4).setInteractive();

        this.add.image(largura/2, 9*altura/10, 'bolinha-indicadora').setFlip(true, false);

        this.btAnt.on('pointerdown', () => {
            this.scene.start("MenuMaterias1")
        })

    }

    /**
     * @method update
     * @description Método de atualização da cena (atualmente vazio).
     */
    update(){
        
    }
}