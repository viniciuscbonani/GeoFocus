class TelaConfiguracoes extends Phaser.Scene {
    
    constructor() {
        super("TelaConfiguracoes"); 
    }

    preload () {
        this.load.image("btvoltar", 'assets/botoes/btvoltar.png');
        
        // Carregue as imagens dos seus botões de volume aqui!
        // Ajuste o caminho dos arquivos conforme a sua pasta.
        this.load.image("btMenos", "assets/botoes/botao-menos.png");
        this.load.image("btMais", "assets/botoes/botao-mais.png");
        this.load.image("btVolume", "assets/botoes/botao-volume.png");
    }

    create () {
        const L = this.scale.width;
        const A = this.scale.height;

        // --- ESTILOS DE TEXTO ---
        const quizTextStyle2 = {
            fontFamily: 'Montserrat', 
            fontSize: '80px', // Aumentei um pouquinho para destacar
            fontStyle: 'bold',
            color: '#283b94',
            align: 'center'
        };
        
        // Texto "ÁUDIO"
        this.add.text(L / 2, 200, 'ÁUDIO', quizTextStyle2).setOrigin(0.5);

        // Botão de voltar
        let btVoltar = this.add.image(150, 150, 'btvoltar').setScale(0.3).setInteractive();
        btVoltar.on('pointerdown', () => {
            this.scene.start('MenuMaterias1'); // Ajuste para o seu menu correto
        });


        // ==========================================
        // SISTEMA DE VOLUME
        // ==========================================

        const yVolume = A / 2 + 50; // Altura onde ficarão os botões
        const xMenos = L / 2 - 400; // Posição do botão de Menos
        const xMais = L / 2 + 400;  // Posição do botão de Mais
        const margemBtVolume = 170;   // Para a bolinha não grudar/ficar por cima dos botões

        // 1. Desenhando a linha azul (Trilho do volume)
        let graphics = this.add.graphics();
        graphics.lineStyle(25, 0x283b94, 1); // Espessura 25, Cor Azul Escuro, Opacidade 1
        graphics.beginPath();
        graphics.moveTo(xMenos, yVolume);
        graphics.lineTo(xMais, yVolume);
        graphics.strokePath();

        // 2. Adicionando as imagens dos botões e bolinha
        let btMenos = this.add.image(xMenos, yVolume, 'btMenos').setInteractive();
        let btMais = this.add.image(xMais, yVolume, 'btMais').setInteractive();
        let btVolume = this.add.image(L / 2, yVolume, 'btVolume').setDepth(10); // setDepth garante que fica por cima da linha

        // 3. Pegando o volume atual do jogo (se não houver, assume 1, que é o máximo)
        let volumeAtual = this.sound.volume !== undefined ? this.sound.volume : 1;

        // Função que calcula onde a bolinha deve ficar com base no volume e faz a animação
        const atualizarbtVolume = () => {
            // O espaço em que a bolinha pode andar
            const minX = xMenos + margemBtVolume;
            const maxX = xMais - margemBtVolume;
            
            // Regra de 3 para achar o X da bolinha baseado no volume atual (0 a 1)
            const novoX = minX + (volumeAtual * (maxX - minX));

            // Animação suave para a bolinha deslizar
            this.tweens.add({
                targets: btVolume,
                x: novoX,
                duration: 200, // Tempo do deslize em milissegundos
                ease: 'Power2'
            });
        };

        // Posiciona a bolinha no lugar certo assim que a tela abre
        atualizarbtVolume();

        // 4. Lógica de clique no botão de MAIS
        btMais.on('pointerdown', () => {
            volumeAtual += 0.1; // Aumenta 10%
            if (volumeAtual > 1) volumeAtual = 1; // Trava no máximo (1)
            
            this.sound.volume = volumeAtual; // Aplica o volume no jogo todo
            atualizarbtVolume(); // Move a bolinha
            
            // Efeito visual no botão pra dar resposta ao clique
            this.tweens.add({ targets: btMais, scale: 0.9, yoyo: true, duration: 100 });
        });

        // 5. Lógica de clique no botão de MENOS
        btMenos.on('pointerdown', () => {
            volumeAtual -= 0.1; // Diminui 10%
            if (volumeAtual < 0) volumeAtual = 0; // Trava no mínimo (0)
            
            this.sound.volume = volumeAtual; // Aplica o volume no jogo todo
            atualizarbtVolume(); // Move a bolinha
            
            // Efeito visual no botão pra dar resposta ao clique
            this.tweens.add({ targets: btMenos, scale: 0.9, yoyo: true, duration: 100 });
        });
    }
}