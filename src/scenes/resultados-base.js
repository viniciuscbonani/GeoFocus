class BaseResultados extends Phaser.Scene {

    constructor(chaveCena){
        super(chaveCena);
    }

    init(data) {
        if (data && data.estrelasAcumuladas !== undefined) {
            this.estrelasAcumuladas = data.estrelasAcumuladas;
        } else {
            this.estrelasAcumuladas = 0; 
        }

        this.chaveFaseInicial = (data && data.chaveFaseInicial) ? data.chaveFaseInicial : "MATÉRIA";
        this.proximaFase = "MenuMaterias1";
    }

    preload(){
        this.load.image("estrela", "assets/estrelas/estrela.png");
        this.load.image("estrela-vazia", "assets/estrelas/estrela-vazia.png");
        this.load.image('btNext', 'assets/botoes/bt-next.png'); 
    }

    create() {
        const L = this.scale.width;
        const A = this.scale.height;

        const estiloTexto = {
            fontFamily: 'Montserrat',
            fontSize: '80px',
            fontStyle: 'bold',
            color: '#283b94',
            align: 'center'
        };

        this.add.text(L / 2, A * 0.2, `PARABÉNS! VOCÊ CONCLUIU:\n${this.chaveFaseInicial}`, estiloTexto)
            .setOrigin(0.5);

        this.criarEstrelas(L / 2, A / 2);

        this.add.image(L / 2, A * 0.8, 'btNext')
            .setInteractive()
            .setScale(0.8)
            .on('pointerdown', () => {
                this.scene.start(this.proximaFase);
            });
    }

    criarEstrelas(xCentral, yCentral) {
        const espacamento = 300; 
        const posicoesFinaisX = [xCentral - espacamento, xCentral, xCentral + espacamento];
        const posicaoFinalY = yCentral;
        const screenWidth = this.scale.width;
        const screenHeight = this.scale.height;

        // --- CRIAR OBJETOS NAS POSIÇÕES INICIAIS ---
        let texture1 = (0 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size1 = (texture1 === "estrela-vazia") ? 235 : 200;
        let estrela1 = this.add.image(-100, -100, texture1)
            .setDisplaySize(size1, size1)
            .setAlpha(0); 

        let texture2 = (1 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size2 = (texture2 === "estrela-vazia") ? 235 : 200;
        let estrela2 = this.add.image(posicoesFinaisX[1], screenHeight + 100, texture2)
            .setDisplaySize(size2, size2)
            .setAlpha(0); 

        let texture3 = (2 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size3 = (texture3 === "estrela-vazia") ? 235 : 200;
        let estrela3 = this.add.image(screenWidth + 100, -100, texture3)
            .setDisplaySize(size3, size3)
            .setAlpha(0); 


        // --- ANIMAÇÕES (DELAYS ZERADOS PARA BATER COM O CRONÔMETRO) ---

        this.tweens.add({
            targets: estrela1,
            x: { value: posicoesFinaisX[0], ease: 'Linear' },     // MU (X Constante)
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' },    // MUV (Y Freando)
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,
            delay: 0 // Removido para sincronizar perfeitamente
        });

        this.tweens.add({
            targets: estrela2,
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' }, 
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,                                     
            delay: 0 
        });

        this.tweens.add({
            targets: estrela3,
            x: { value: posicoesFinaisX[2], ease: 'Linear' },     // MU (X Constante)
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' },    // MUV (Y Freando)
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,                                         
            delay: 0 
        });

        // --- CRONÔMETRO DE POSIÇÕES (AJUSTADO PARA 3 SEGUNDOS) ---
        let contadorSegundos = 0;

        this.time.addEvent({
            delay: 1000, 
            repeat: 2,   // Agora repete apenas nos segundos 1, 2 e 3
            callback: () => {
                contadorSegundos++;
                console.log(`--- Tempo de Animação: ${contadorSegundos} segundo(s) ---`);
                
                // Arredondando para ter números cravados no log
                let x1 = Math.round(estrela1.x);
                let y1 = Math.round(estrela1.y);
                
                let x2 = Math.round(estrela2.x);
                let y2 = Math.round(estrela2.y);
                
                let x3 = Math.round(estrela3.x);
                let y3 = Math.round(estrela3.y);

                console.log(`Estrela 1 (Esq): X = ${x1}, Y = ${y1}`);
                console.log(`Estrela 2 (Meio): X = ${x2}, Y = ${y2}`);
                console.log(`Estrela 3 (Dir):  X = ${x3}, Y = ${y3}\n\n`);
            }
        });
    }
}