/**
 * @class BaseMapa
 * @extends Phaser.Scene
 * @description Classe base para cenas de mapa interativo, onde o jogador clica em áreas do mapa para responder perguntas baseadas em cores.
 */
class BaseMapa extends Phaser.Scene {
    /**
     * @constructor
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} perguntaTexto - O texto da pergunta a ser exibida.
     * @param {Object} alvoCor - Objeto com min e max para a faixa de cor verde (g) alvo.
     * @param {string} chaveMapa - Chave para a imagem do mapa carregada.
     * @param {string} caminhoArquivo - Caminho para o arquivo da imagem do mapa.
     * @param {string} proximaFase - Chave da próxima cena após acerto.
     * @param {string} [menuFases] - Chave do menu de fases (opcional).
     * @description Inicializa a cena base do mapa com parâmetros específicos.
     */
    constructor(chaveCena, perguntaTexto, alvoCor, chaveMapa, caminhoArquivo, proximaFase, menuFases) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto; // Texto da pergunta
        this.alvoCor = alvoCor; // Código g (rgb) da cor alvo
        this.chaveMapa = chaveMapa; // Ex: "mapa_brasil" ou "mapa_mundo"
        this.caminhoArquivo = caminhoArquivo; // Ex: "assets/mapas/brasil.png"
        this.proximaFase = proximaFase; // Chave da próxima fase do botão voltar
    }

    /**
     * @method preload
     * @description Carrega os assets necessários, incluindo o mapa, imagens de feedback e áudios.
     */
    preload() {
        // Carrega o mapa específico desta fase
        this.load.image(this.chaveMapa, this.caminhoArquivo);

        // Assets que se repetem sempre
        this.load.image("correto", "assets/correto-novo.png");
        this.load.image("incorreto", "assets/incorreto-novo.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png')

        //Carrega os áudios
        this.load.audio("somCorreto", "assets/audio/correto.wav")
        this.load.audio("somErro", "assets/audio/incorreto.wav")
    }

    /**
     * @method create
     * @description Cria os elementos da cena, incluindo mapa interativo, texto da pergunta, botões e lógica de interação.
     */
    create() {

        this.somCorreto = this.sound.add("somCorreto")
        this.somErro = this.sound.add("somErro")

        const L = this.scale.width; // Largura da tela
        const A = this.scale.height; // Altura da tela

        // Usa a chave dinâmica para criar a imagem
        this.mapa = this.add.image(2 * L / 3, A / 2, this.chaveMapa).setInteractive();
        this.mapa.enable = true;


        // Estilo de texto focado em acessibilidade/baixa visão
        this.add.text(L / 10, A / 2, this.perguntaTexto, {
            fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }).setOrigin(0, 0.5);

         // Feedback visual
        this.correto = this.add.image(L / 2, A / 2, "correto").setVisible(false).setScale(1.3);
        this.errado = this.add.image(L / 2, A / 2, "incorreto").setVisible(false).setScale(1.3);

        // Botão para próxima fase
        this.btNext = this.add.image(9*L/10, 9*A/10, 'btnext').setScale(0.9).setVisible(false);

        // Interatividade do mapa
        this.mapa.on("pointerdown", (pointer) => {
            if (!this.mapa.enable) return; // Se o mapa está desativado sai da função

            // Pega o x e y do mapa
            const xLocal = pointer.x - this.mapa.x + (this.mapa.width * this.mapa.originX);
            const yLocal = pointer.y - this.mapa.y + (this.mapa.height * this.mapa.originY);

            // Pega o pixel da imagem correta do mapa
            const cor = this.textures.getPixel(xLocal, yLocal, this.chaveMapa);

            // Se a cor.g existe e está entre o min e o máx... 
            if (cor && cor.g > this.alvoCor.min && cor.g < this.alvoCor.max) {
                 this.somCorreto.play()
                this.mapa.enable = false; // Desativa o mapa
                this.correto.setVisible(true);
                this.btNext.setVisible(true).setInteractive() // Botão de próxima fase fica clicável
            } else {
                 this.somErro.play()
                this.errado.setVisible(true);
                this.time.delayedCall(1500, () => this.errado.setVisible(false)); // Tempo para o feedback de incorreto mostrar na tela
            }
        });

        // Botão de Voltar ao menu
        this.btVoltar = this.add.image(L/10, A/10, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('MenuMaterias1')
        })

        // Botão de próxima fase
        this.btNext.on('pointerdown', () => {
            this.scene.start(this.proximaFase)
        })

    }
}