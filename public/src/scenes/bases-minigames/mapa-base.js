/**
 * @class BaseMapa
 * @extends Phaser.Scene
 * @description Classe base para cenas de mapa interativo.
 */

// Variável global para controlar se a lupa está ativa no mapa
let lupaMapaAtiva = false;

class BaseMapa extends Phaser.Scene {
    /**
     * Construtor da classe BaseMapa.
     * @param {string} chaveCena - Identificador único da cena no Phaser (ex: "CenaCerrado", "CenaAmazonia").
     *                            Usado para ativar/desativar e referenciar a cena em todo o jogo.
     * @param {string} perguntaTexto - Pergunta exibida em tela para guiar o aluno (ex: "CLIQUE NA REGIÃO DO CERRADO").
     *                                Lido em voz alta via síntese de fala (text-to-speech).
     * @param {object} alvoCor - Objeto contendo o intervalo de cor verde alvo: {min: número, max: número}.
     *                          Define qual tom de verde (0-255) é considerado resposta correta no mapa.
     *                          Exemplo: {min: 100, max: 150} aceita tons de verde nesse intervalo.
     * @param {string} chaveMapa - Chave identificadora da imagem do mapa no gerenciador de texturas do Phaser.
     *                            Usada para referenciar a imagem carregada (ex: "mapa-brasil-verde").
     * @param {string} caminhoArquivo - Caminho completo da imagem do mapa (ex: "assets/mapas/mapa-brasil.png").
     *                                 Deve estar relativizado à pasta "public/" do projeto.
     * @param {string} proximaFase - Chave da cena seguinte após acerto (ex: "ResultadoGeofisica1").
     *                              Define para onde o jogador vai após responder corretamente.
     * @param {string} menuFases - Chave do menu de fases para voltar (ex: "MenuGeofisica").
     *                            Usado pelo botão voltar para retornar ao mesmo menu de origem.
     */
    constructor(chaveCena, perguntaTexto, alvoCor, chaveMapa, caminhoArquivo, proximaFase, menuFases) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto;
        this.alvoCor = alvoCor;
        this.chaveMapa = chaveMapa;
        this.caminhoArquivo = caminhoArquivo;
        this.proximaFase = proximaFase;
        this.menuFases = menuFases;
    }

    /**
     * Método init: Inicializa dados passados para a cena.
     * @param {object} data - Dados passados ao iniciar a cena, incluindo estrelas acumuladas e chave da fase inicial.
     */
    init(data) {
        lupaMapaAtiva = false; // Reseta o estado da lupa
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0; // Estrelas acumuladas do jogador
        this.chaveFaseInicial = data.chaveFaseInicial || "QuizGeoFisica1"; // Chave da fase inicial padrão
    }

    /**
     * Método preload: Carrega os assets necessários para a cena.
     */
    preload() {
        this.load.image(this.chaveMapa, this.caminhoArquivo); // Carrega a imagem do mapa
        this.load.image("correto", "assets/correto-novo.png"); // Imagem de feedback correto
        this.load.image("incorreto", "assets/incorreto-novo.png"); // Imagem de feedback incorreto
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png'); // Botão de voltar
        this.load.audio("somCorreto", "assets/audio/correto.wav"); // Som de resposta correta
        this.load.audio("somErro", "assets/audio/incorreto.wav"); // Som de resposta incorreta
        this.load.image('lupa', 'assets/mapas/lupa.png'); // Imagem da lupa para zoom
    }

    /**
     * Método create: Cria os elementos da cena, configura interações e lógica do jogo.
     */
    create() {
        this.errouNestaFase = false; // Flag para verificar se o jogador errou nesta fase

        // Adiciona sons à cena
        this.somCorreto = this.sound.add("somCorreto");
        this.somErro = this.sound.add("somErro");
        this.feedback = false; // Flag para controlar se o feedback está ativo

        const L = this.scale.width; // Largura da tela
        const A = this.scale.height; // Altura da tela

        // Adiciona a imagem do mapa como interativa
        this.mapa = this.add.image(2 * L / 3 + 100, A / 2, this.chaveMapa).setInteractive();
        this.mapa.enable = true; // Habilita interações no mapa

        // Adiciona o texto da pergunta
        this.texto = this.add.text(L / 10 - 100, A / 2, this.perguntaTexto, {
            fontFamily: 'Montserrat', fontSize: '66px', fontStyle: 'bold',
            color: '#283b94', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }).setOrigin(0, 0.5).setInteractive(); // Texto interativo para leitura

        // Chama a função para ler o texto em voz alta
        this.lerTexto(this.perguntaTexto);
        // Evento para reler o texto ao clicar
        this.texto.on('pointerdown', () => {
            this.lerTexto(this.perguntaTexto);
        });

        // Adiciona imagens de feedback (correto/incorreto), inicialmente invisíveis
        this.correto = this.add.image(L / 2, A / 2, "correto").setVisible(false).setScale(1.45).setDepth(100);
        this.errado = this.add.image(L / 2, A / 2, "incorreto").setVisible(false).setScale(1.45).setDepth(100);

        // Adiciona botão de voltar
        this.btVoltar = this.add.image(L/10 + 10, A/10 + 10, 'btvoltar').setScale(0.3).setInteractive();

        // Função para configurar zoom com a lupa
        const configurarZoomLupa = (objeto, escalaOriginal) => {
            objeto.on('pointerover', () => {
                if (lupaMapaAtiva) objeto.setScale(escalaOriginal * 1.30); // Aumenta escala ao passar o mouse se lupa ativa
            });
            objeto.on('pointerout', () => {
                objeto.setScale(escalaOriginal); // Restaura escala original
            });
        };

        // Aplica zoom à lupa nos objetos interativos
        configurarZoomLupa(this.mapa, 1.0);
        configurarZoomLupa(this.texto, 1.0);
        configurarZoomLupa(this.btVoltar, 0.3);

        // Adiciona botão da lupa para ativar/desativar zoom
        let botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        botaoLupa.on('pointerdown', () => {
            lupaMapaAtiva = !lupaMapaAtiva; // Alterna estado da lupa
            if (lupaMapaAtiva) {
                botaoLupa.setAlpha(0.5); // Indica que está ativo
            } else {
                botaoLupa.setAlpha(1); // Indica que está inativo
                // Restaura escalas originais
                this.mapa.setScale(1.0);
                this.texto.setScale(1.0);
                this.btVoltar.setScale(0.3);
            }
        });

        // Evento de clique no mapa para verificar resposta
        this.mapa.on("pointerdown", (pointer) => {
            // Se o feedback estiver ativo, bloqueia cliques
            if (this.feedback) return;
            if (!this.mapa.enable) return;

            // Calcula a escala atual do mapa
            const escalaAtual = this.mapa.scaleX;

            // Calcula tamanho real da imagem com escala
            const larguraReal = this.mapa.width * escalaAtual;
            const alturaReal = this.mapa.height * escalaAtual;

            // Calcula offset do canto superior esquerdo
            const mapaEsquerda = this.mapa.x - (larguraReal * this.mapa.originX);
            const mapaTopo = this.mapa.y - (alturaReal * this.mapa.originY);

            // Converte posição do clique para coordenadas locais da textura
            const xLocal = (pointer.x - mapaEsquerda) / escalaAtual;
            const yLocal = (pointer.y - mapaTopo) / escalaAtual;

            // Obtém a cor do pixel clicado
            const cor = this.textures.getPixel(xLocal, yLocal, this.chaveMapa);

            if (!cor || cor.a < 50) return; // Ignora se pixel transparente

            // Verifica se a cor verde está dentro do alvo
            if (cor && cor.g > this.alvoCor.min && cor.g < this.alvoCor.max) {
                this.somCorreto.play(); // Toca som de correto
                this.mapa.enable = false; // Desabilita mapa
                this.correto.setVisible(true); // Mostra feedback correto
                this.feedback = true;

                // Calcula estrelas ganhas (0 se errou antes, 1 se não)
                let ganhouNesta = this.errouNestaFase ? 0 : 1;
                let novoTotal = this.estrelasAcumuladas + ganhouNesta;

                // Salva no localStorage
                localStorage.setItem(this.chaveFaseInicial, novoTotal);

                // Após 1.5s, vai para próxima fase
                this.time.delayedCall(1500, () => {
                    lupaMapaAtiva = false; // Reseta lupa
                    this.feedback = false;
                    this.scene.start(this.proximaFase, {
                        estrelasAcumuladas: novoTotal,
                        chaveFaseInicial: this.chaveFaseInicial
                    });
                });

            } else {
                this.somErro.play(); // Toca som de erro
                this.errouNestaFase = true; // Marca que errou
                this.errado.setVisible(true); // Mostra feedback incorreto
                this.feedback = true;

                // Após 1.5s, oculta feedback e permite tentar novamente
                this.time.delayedCall(1500, () => {
                    this.errado.setVisible(false);
                    this.feedback = false;
                });
            }
        });

        // Evento para voltar ao menu
        this.btVoltar.on('pointerdown', () => {
            lupaMapaAtiva = false; // Reseta lupa
            this.scene.start('MenuMaterias1'); // Vai para menu de matérias
        });
    }

    /**
     * Método lerTexto: Utiliza síntese de voz para ler o texto fornecido.
     * @param {string} texto - Texto a ser lido.
     */
    lerTexto(texto){
        speechSynthesis.cancel(); // Cancela qualquer fala anterior
        texto = texto.replace(/\n/g, " ").replace(/\s+/g, " "); // Limpa o texto
        let fala = new SpeechSynthesisUtterance(texto); // Cria objeto de fala
        fala.lang = "pt-BR"; // Define idioma português brasileiro
        fala.rate = 1.3; // Velocidade da fala
        fala.pitch = 1; // Tom da voz
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1; // Volume baseado no som do jogo
        speechSynthesis.speak(fala); // Executa a fala
    }
}