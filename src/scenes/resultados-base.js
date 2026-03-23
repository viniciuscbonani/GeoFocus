class BaseResultados extends Phaser.Scene {

    constructor(chaveCena){
        super(chaveCena);
    }

    init(data) {
        // Pega as estrelas que vieram na "mochila" da cena anterior (o mapa ou quiz)
        if (data && data.estrelasAcumuladas !== undefined) {
            this.estrelasAcumuladas = data.estrelasAcumuladas;
        } else {
            this.estrelasAcumuladas = 0; // Se der erro, garante que não fica undefined
        }

        // Garante que pega o nome da fase correto, senão usa "MATÉRIA" como fallback
        this.chaveFaseInicial = (data && data.chaveFaseInicial) ? data.chaveFaseInicial : "MATÉRIA";
        
        // Define a fase de destino ao clicar em avançar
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

        // Texto de Parabéns com o nome da fase que o jogador acabou de concluir
        this.add.text(L / 2, A * 0.2, `PARABÉNS! VOCÊ CONCLUIU:\n${this.chaveFaseInicial}`, estiloTexto)
            .setOrigin(0.5);

        // Chama a função das estrelas
        this.criarEstrelas(L / 2, A / 2);

        // Botão para voltar/avançar para o menu
        this.add.image(L / 2, A * 0.8, 'btNext')
            .setInteractive()
            .setScale(0.8)
            .on('pointerdown', () => {
                this.scene.start(this.proximaFase);
            });
    }

    criarEstrelas(xCentral, yCentral) {
        // Posições finais alinhadas no centro
        const espacamento = 300; 
        const posicoesFinaisX = [xCentral - espacamento, xCentral, xCentral + espacamento];
        const posicaoFinalY = yCentral;
        const screenWidth = this.scale.width;
        const screenHeight = this.scale.height;

        // --- CRIAR OBJETOS NAS POSIÇÕES FINAIS (OCULTOS NO INÍCIO) ---

        // Estrela 1 (Esquerda)
        let texture1 = (0 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size1 = (texture1 === "estrela-vazia") ? 235 : 200;
        let estrela1 = this.add.image(posicoesFinaisX[0], posicaoFinalY, texture1)
            .setDisplaySize(size1, size1)
            .setAlpha(0); 

        // Estrela 2 (Meio)
        let texture2 = (1 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size2 = (texture2 === "estrela-vazia") ? 235 : 200;
        let estrela2 = this.add.image(posicoesFinaisX[1], posicaoFinalY, texture2)
            .setDisplaySize(size2, size2)
            .setAlpha(0); 

        // Estrela 3 (Direita)
        let texture3 = (2 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size3 = (texture3 === "estrela-vazia") ? 235 : 200;
        let estrela3 = this.add.image(posicoesFinaisX[2], posicaoFinalY, texture3)
            .setDisplaySize(size3, size3)
            .setAlpha(0); 


        // --- ADICIONAR ANIMAÇÕES DE ENTRADA (TWEENS) ---

        // Animação Estrela Esquerda (Vem do Canto Superior Esquerdo)
        this.tweens.add({
            targets: estrela1,
            x: { from: -100, to: posicoesFinaisX[0] }, // Vem de fora da tela à esquerda
            y: { from: -100, to: posicaoFinalY },      // Vem de fora da tela acima
            alpha: { from: 0, to: 1 },
            duration: 3000,
            ease: 'Cubic.easeOut',
            delay: 100 // Aparece quase na hora
        });

        // Animação Estrela Meio (Vem do Inferior do Meio)
        this.tweens.add({
            targets: estrela2,
            y: { from: screenHeight + 100, to: posicaoFinalY }, // Vem de baixo da tela
            alpha: { from: 0, to: 1 },
            duration: 3000,
            ease: 'Cubic.easeOut',
            delay: 500 // Aparece depois da primeira
        });

        // Animação Estrela Direita (Vem do Canto Superior Direito)
        this.tweens.add({
            targets: estrela3,
            x: { from: screenWidth + 100, to: posicoesFinaisX[2] }, // Vem de fora da tela à direita
            y: { from: -100, to: posicaoFinalY },                   // Vem de fora da tela acima
            alpha: { from: 0, to: 1 },
            duration: 3000,
            ease: 'Cubic.easeOut',
            delay: 900 // Aparece por último
        });

        // --- CRONÔMETRO DE POSIÇÕES NO CONSOLE ---
        let contadorSegundos = 0;

        this.time.addEvent({
            delay: 1000, // Tempo de espera: 1000ms = 1 segundo
            repeat: 3,   // Vai repetir mais 3 vezes (cobrindo o segundo 1, 2, 3 e 4)
            callback: () => {
                contadorSegundos++;
                console.log(`--- Tempo de Animação: ${contadorSegundos} segundo(s) ---`);
                console.log(`Estrela 1 (Esquerda): X = ${estrela1.x.toFixed(2)}, Y = ${estrela1.y.toFixed(2)}`);
                console.log(`Estrela 2 (Meio):     X = ${estrela2.x.toFixed(2)}, Y = ${estrela2.y.toFixed(2)}`);
                console.log(`Estrela 3 (Direita):  X = ${estrela3.x.toFixed(2)}, Y = ${estrela3.y.toFixed(2)}\n\n`);
            }
        });
    }
}