/**
 * @class BaseMenuFases
 * @extends Phaser.Scene
 * @description Classe base para menus de seleção de fases, exibindo título, botões para diferentes quizzes, sistema de estrelas e lupa de acessibilidade.
 */

// Variável global para controle da lupa no menu
let lupaAtiva = false;

class BaseMenuFases extends Phaser.Scene {

    /**
     * @constructor
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} tipoMenu - O título do menu a ser exibido.
     * @param {string} caminhoBt1 - Chave da cena para o botão 1.
     * @param {string} caminhoBt2 - Chave da cena para o botão 2.
     * @param {string} caminhoBt3 - Chave da cena para o botão 3.
     * @param {number} [nPagina] - Número da página (opcional).
     * @description Inicializa o menu base de fases com parâmetros específicos.
     */
    constructor(chaveCena, tipoMenu, caminhoBt1, caminhoBt2, caminhoBt3, nPagina) {
        super(chaveCena);
        this.chaveCena = chaveCena
        this.tipoMenu = tipoMenu;
        this.caminhoBt1 = caminhoBt1;
        this.caminhoBt2 = caminhoBt2;
        this.caminhoBt3 = caminhoBt3;
        this.nPagina = nPagina;
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões, estrelas e lupa.
     */
    preload() {
        this.load.image('bot1', 'assets/botoes/bot-1.png');
        this.load.image('bot2', 'assets/botoes/bot-2.png');
        this.load.image('bot3', 'assets/botoes/bot-3.png');
        
        // LUPA
        this.load.image('lupa', 'assets/mapas/lupa.png');

        // ESTRELAS
        this.load.image('estrela', 'assets/estrelas/estrela.png'); 
        this.load.image('estrela-vazia', 'assets/estrelas/estrela-vazia.png');
    }

    /**
     * @method create
     * @description Cria os elementos do menu, incluindo texto do título, botões, sistema de estrelas e lógica da lupa.
     */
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

        // --- ELEMENTOS E BOTÕES INTERATIVOS ---
        this.tituloText = this.add.text(largura / 2, altura / 10, this.tipoMenu, this.styleText)
            .setOrigin(0.5)
            .setInteractive();
            
        this.btVoltar = this.add.image(largura / 10 + 10, altura / 10 + 10, 'btvoltar')
            .setScale(0.3)
            .setInteractive();

        const posBt1X = largura / 6;
        const posBt2X = 3 * largura / 6;
        const posBt3X = 5 * largura / 6;
        const posBtsY = altura / 2;

        this.bt1 = this.add.image(posBt1X, posBtsY, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(posBt2X, posBtsY, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(posBt3X, posBtsY, 'bot3').setScale(0.8).setInteractive();


        // --- SISTEMA DE ESTRELAS ---
        // Função interna para desenhar as estrelas embaixo de cada botão
        const desenharEstrelas = (x, y, idFase) => {
            // Busca no navegador quantas estrelas tem salva para essa fase. Se não tiver, é 0.
            const estrelasGanhas = parseInt(localStorage.getItem(idFase)) || 0;
            
            const espacamento = 150; // Distância horizontal entre uma estrela e outra
            const inicioX = x - espacamento; // Ponto de partida para centralizar as 3
            const posicaoYEstrelas = y - 200; // Distância das estrelas acima do botão

            for (let i = 0; i < 3; i++) {
                // Se o índice da estrela for menor que as estrelas ganhas, ela é cheia. Senão, vazia.
                let tipoEstrela = (i < estrelasGanhas) ? 'estrela' : 'estrela-vazia';
                
                // Cria a imagem
                let imagemEstrela = this.add.image(inicioX + (i * espacamento), posicaoYEstrelas, tipoEstrela);
                
                // Ajusta o tamanho dependendo de qual for
                if (tipoEstrela === 'estrela') {
                    imagemEstrela.setScale(0.08); // <-- AJUSTE AQUI SE AINDA FICAR GRANDE (0.2, 0.3, etc)
                } else {
                    imagemEstrela.setScale(0.6); // Mantém a vazia no tamanho atual
                }
            }
        };

        // Chama a função para desenhar as estrelas debaixo de cada botão usando o caminho como ID de salvamento
        desenharEstrelas(posBt1X, posBtsY, this.caminhoBt1);
        desenharEstrelas(posBt2X, posBtsY, this.caminhoBt2);
        desenharEstrelas(posBt3X, posBtsY, this.caminhoBt3);


        // --- SISTEMA DE LUPA E ZOOM ---
        const configurarZoomLupa = (objeto, escalaOriginal) => {
            objeto.on('pointerover', () => {
                if (lupaAtiva) {
                    // Multiplica a escala original por 1.2 (aumento de 20%)
                    objeto.setScale(escalaOriginal * 1.2); 
                }
            });

            objeto.on('pointerout', () => {
                // Quando o mouse sai, ou se a lupa for desligada, volta ao normal
                objeto.setScale(escalaOriginal); 
            });
        };

        // Aplica o efeito visual da lupa nos botões e título
        configurarZoomLupa(this.bt1, 0.8);
        configurarZoomLupa(this.bt2, 0.8);
        configurarZoomLupa(this.bt3, 0.8);
        configurarZoomLupa(this.btVoltar, 0.3);
        configurarZoomLupa(this.tituloText, 1.0);


        // --- CONTROLE DA LUPA E CLIQUES ---
        let botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        // Muda cor da lupa e estado quando clicada
        botaoLupa.on('pointerdown', () => {
            // inverte o estado da lupa on/off
            lupaAtiva = !lupaAtiva; 
    
            if (lupaAtiva) {
                botaoLupa.setAlpha(0.5); // Fica transparente para indicar que tá ligado
            } else {
                botaoLupa.setAlpha(1); // Volta ao normal
                
                // lupa desligada = volta tudo ao tamanho normal
                this.bt1.setScale(0.8);
                this.bt2.setScale(0.8);
                this.bt3.setScale(0.8);
                this.btVoltar.setScale(0.3);
                this.tituloText.setScale(1.0);
            }
        });

        // Eventos de clique para mudar de cena (bloqueados se a lupa estiver ativa)
        this.bt1.on('pointerdown', () => {
            if (!lupaAtiva) {
                this.scene.start(this.caminhoBt1);
            }
        });

        this.bt2.on('pointerdown', () => {
            if (!lupaAtiva) {
                this.scene.start(this.caminhoBt2);
            }
        });

        this.bt3.on('pointerdown', () => {
            if (!lupaAtiva) {
                this.scene.start(this.caminhoBt3);
            }
        });

        this.btVoltar.on('pointerdown', () => {
            if (!lupaAtiva) {
                if (this.chaveCena === "menuGeoFisica" || this.chaveCena === "menuEspacoUrbano" || this.chaveCena === "menuGeopolitica") {
                    this.scene.start("MenuMaterias1");
                } else {
                    this.scene.start("MenuMaterias2");
                }
            }
        });      
    }

    /**
     * @method update
     * @description Método de atualização da cena.
     */
    update() {

    }
}