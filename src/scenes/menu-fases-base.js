class BaseMenuFases extends Phaser.Scene {
    constructor(chaveCena, tipoMenu, caminhoBt1, caminhoBt2, caminhoBt3, nPagina) {
        super(chaveCena);
        this.chaveCena = chaveCena
        this.tipoMenu = tipoMenu;
        this.caminhoBt1 = caminhoBt1;
        this.caminhoBt2 = caminhoBt2;
        this.caminhoBt3 = caminhoBt3;
        this.nPagina = nPagina;
    }

    preload() {
        if (this.nPagina === 1) {
            this.load.image('bot1', 'assets/botoes/bot-1.png');
            this.load.image('bot2', 'assets/botoes/bot-2.png');
            this.load.image('bot3', 'assets/botoes/bot-3.png');
        }
        else if (this.nPagina === 2) {
            this.load.image('bot4', 'assets/botoes/bot-1.png');
            this.load.image('bot5', 'assets/botoes/bot-2.png');
            this.load.image('bot6', 'assets/botoes/bot-3.png');
        }
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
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
        }

        this.add.text(largura / 2, altura / 10, this.tipoMenu, this.styleText).setOrigin(0.5);

        this.btVoltar = this.add.image(largura / 10, altura / 10, 'btvoltar').setScale(0.3).setInteractive();

        this.bt1 = this.add.image(largura / 6, altura / 2, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(3 * largura / 6, altura / 2, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(5 * largura / 6, altura / 2, 'bot3').setScale(0.8).setInteractive();
        //this.bt4 = this.add.image(largura / 6, (2 * altura / 3) + 40, 'bot4').setScale(0.8).setInteractive();
        //this.bt5 = this.add.image(3 * largura / 6, (2 * altura / 3) + 40, 'bot5').setScale(0.8).setInteractive();
        //this.bt6 = this.add.image(5 * largura / 6, (2 * altura / 3) + 40, 'bot6').setScale(0.8).setInteractive();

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
            if (this.chaveCena === "menuGeoFisica" || this.chaveCena === "menuEspacoUrbano" || this.chaveCena === "menuGeopolitica"){
                this.scene.start("MenuMaterias1")
            }
            else{
                this.scene.start("MenuMaterias2")
            }
            })
    }

    update() {

    }
}