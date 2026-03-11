class BaseMenuFases extends Phaser.Scene {
    constructor(chaveCena, tipoMenu, caminhoBt1, caminhoBt2, caminhoBt3) {
        super(chaveCena);
        this.tipoMenu = tipoMenu;
        this.caminhoBt1 = caminhoBt1;
        this.caminhoBt2 = caminhoBt2;
        this.caminhoBt3 = caminhoBt3;
    }

    preload() {
        this.load.image('bot1', 'assets/botoes/bot-1.png');
        this.load.image('bot2', 'assets/botoes/bot-2.png');
        this.load.image('bot3', 'assets/botoes/bot-3.png');
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
    }

    create() {
        const largura = this.cameras.main.width;
        const altura = this.cameras.main.height;

        this.add.text(largura / 2, altura / 10, this.tipoMenu, { fontSize: '64px', fill: "#1f3a93", fontWeight: 'bold' }).setOrigin(0.5);

        this.btVoltar = this.add.image(largura / 10, altura / 10, 'btvoltar').setScale(0.3).setInteractive();

        this.bt1 = this.add.image(largura / 6, altura / 3, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(3 * largura / 6, altura / 3, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(5 * largura / 6, altura / 3, 'bot3').setScale(0.8).setInteractive();
        this.bt4 = this.add.image(largura / 6, (2 * altura / 3) + 40, 'bot4').setScale(0.8).setInteractive();
        this.bt5 = this.add.image(3 * largura / 6, (2 * altura / 3) + 40, 'bot5').setScale(0.8).setInteractive();
        this.bt6 = this.add.image(5 * largura / 6, (2 * altura / 3) + 40, 'bot6').setScale(0.8).setInteractive();

        this.bt1.on('pointerdown', () => {
            this.scene.start('CenaCerrado');
        })

        this.bt2.on('pointerdown', () => {
            this.scene.start('Quiz1');
        })

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuMaterias1')
        })


    }

    update() {

    }
}