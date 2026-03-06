class MenuMaterias extends Phaser.Scene {
    constructor () {
        super("MenuMaterias");
    }

    preload(){
        this.load.image('agr', 'assets/icones/planta.png');
        this.load.image('amb', 'assets/icones/ambiente.png');
        this.load.image('fis', 'assets/icones/fisica.png');
        this.load.image('geo', 'assets/icones/geopoli.png');
        this.load.image('ind', 'assets/icones/industria.png');
        this.load.image('urb', 'assets/icones/urbana.png');
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
    }

    create(){
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        this.add.text(largura/2, altura/10, "MATERIAS", {fontSize: '64px', fill: "#1f3a93", fontWeight: 'bold'}).setOrigin(0.5);

        this.bt1 = this.add.image(largura/6, altura/3, 'agr').setScale(0.4).setInteractive();
        this.bt2 = this.add.image(3*largura/6, altura/3, 'amb').setScale(0.4).setInteractive();
        this.bt3 = this.add.image(5*largura/6, altura/3, 'fis').setScale(0.4).setInteractive();
        this.bt4 = this.add.image(largura/6, (2*altura/3) + 90, 'geo').setScale(0.4).setInteractive();
        this.bt5 = this.add.image(3*largura/6, (2*altura/3) + 90, 'ind').setScale(0.4).setInteractive();
        this.bt6 = this.add.image(5*largura/6, (2*altura/3) + 90, 'urb').setScale(0.4).setInteractive();

        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();

        this.bt1.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt2.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt3.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt4.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt5.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.bt6.on('pointerdown', ()=>{
            this.scene.start('MenuFases');
        })

        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene')
        })

        

    }

    update(){
        
    }
}