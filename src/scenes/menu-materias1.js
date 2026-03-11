class MenuMaterias1 extends Phaser.Scene {
    constructor () {
        super("MenuMaterias1");
    }

    preload(){
        this.load.image('bot-geopolitica', 'assets/botoes/bt-geopolitica.png');
        this.load.image('bot-geofisica', 'assets/botoes/bt-geofisica.png');
        this.load.image('bot-espaco-urbano', 'assets/botoes/bt-espaco-urbano.png');
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png')
    }

    create(){
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        this.add.text(largura/2, altura/10, "MATERIAS", {fontSize: '64px', fill: "#1f3a93", fontWeight: 'bold'}).setOrigin(0.5);

        this.bt1 = this.add.image(largura/6, altura/2, 'bot-geopolitica').setScale(1.1).setInteractive();
        this.bt2 = this.add.image(3*largura/6, altura/2, 'bot-geofisica').setScale(1.1).setInteractive();
        this.bt3 = this.add.image(5*largura/6, altura/2, 'bot-espaco-urbano').setScale(1.1).setInteractive();

        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();

        this.styleText = {fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }}

        this.add.text (largura/6, 1.5*altura/2, 'GEOPOLÍTICA', this.styleText).setOrigin(0.5);
        this.add.text (3*largura/6, 1.5*altura/2, 'ESPAÇO\nURBANO', this.styleText).setOrigin(0.5);
        this.add.text (5*largura/6, 1.5*altura/2, 'GEOFÍSICA', this.styleText).setOrigin(0.5);

        this.bt1.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt2.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt3.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene')
        })

        this.btNext = this.add.image(9*largura/10, 9*altura/10, 'btnext').setScale(0.9).setInteractive();
        //this.btAnt = this.add.image(1*largura/10, 9*altura/10, 'btnext').setScale(0.9).setFlip(true, false);

        this.btNext.on('pointerdown', () => {
            console.log("a")
            this.scene.start("MenuMaterias2")
        })

    }

    update(){
        
    }
}