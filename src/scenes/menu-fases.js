class MenuFases extends Phaser.Scene {
    constructor () {
        super("MenuFases");
    }

    preload(){
        this.load.image('bot1', 'assets/botoes/bot-1.png');
        this.load.image('bot2', 'assets/botoes/bot-2.png');
        this.load.image('bot3', 'assets/botoes/bot-3.png');
        this.load.image('bot4', 'assets/botoes/bot-4.png');
        this.load.image('bot5', 'assets/botoes/bot-5.png');
        this.load.image('bot6', 'assets/botoes/bot-6.png');
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
    }

    create(){
        const largura = this.cameras.main.width;
        const altura = this.cameras.main.height;

        this.add.text(largura/2, altura/10, "GEOGRAFIA", {fontSize: '64px', fill: "#1f3a93", fontWeight: 'bold'}).setOrigin(0.5);

        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();

        this.bt1 = this.add.image(largura/6, altura/3, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(3*largura/6, altura/3, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(5*largura/6, altura/3, 'bot3').setScale(0.8).setInteractive();
        this.bt4 = this.add.image(largura/6, (2*altura/3) + 40, 'bot4').setScale(0.8).setInteractive();
        this.bt5 = this.add.image(3*largura/6, (2*altura/3) + 40, 'bot5').setScale(0.8).setInteractive();
        this.bt6 = this.add.image(5*largura/6, (2*altura/3) + 40, 'bot6').setScale(0.8).setInteractive();

        this.bt1.on('pointerdown', ()=>{
            this.scene.start('CenaCerrado');
        })

        this.bt2.on('pointerdown', ()=>{
            this.scene.start('QuizMeioAmbiente1');
        })

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuMaterias1')
        })
        

    }

    update(){
        
    }
}