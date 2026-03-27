/**
 * @class BaseMapa
 * @extends Phaser.Scene
 * @description Classe base para cenas de mapa interativo, onde o jogador clica em áreas do mapa para responder perguntas baseadas em cores, com acessibilidade e sistema contínuo de estrelas.
 */

// Variável global isolada para a lupa do mapa
let lupaMapaAtiva = false;

class BaseMapa extends Phaser.Scene {
    /**
     * @constructor
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} perguntaTexto - O texto da pergunta a ser exibida.
     * @param {string} chaveMapa - Chave para a imagem do mapa carregada.
     * @param {string} caminhoArquivo - Caminho para o arquivo da imagem do mapa.
     * @param {string} proximaFase - Chave da próxima cena após acerto.
     * @param {string} [menuFases] - Chave do menu de fases (opcional).
     * @description Inicializa a cena base da fase do selecionar com parâmetros específicos.
     */
    constructor(chaveCena, perguntaTexto, alvoCor, chaveMapa, caminhoArquivo, proximaFase, menuFases) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto; // Texto da pergunta
        this.alvoCor = alvoCor; // Código g (rgb) da cor alvo
        this.chaveMapa = chaveMapa; // Ex: "mapa_brasil" ou "mapa_mundo"
        this.caminhoArquivo = caminhoArquivo; // Ex: "assets/mapas/brasil.png"
        this.proximaFase = proximaFase; // Chave da próxima fase do botão voltar
        this.menuFases = menuFases; // Mantendo o parâmetro opcional
    }

    /**
     * @method init
     * @description Recebe os dados acumulados das cenas anteriores.
     */
    init(data) {
        // Recebe as estrelas dos quizzes anteriores
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0;
        // Recebe a chave da primeira questão para salvar o progresso no lugar certo
        this.chaveFaseInicial = data.chaveFaseInicial || "QuizGeoFisica1";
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
        // O btnext foi removido daqui pois não será mais usado

        //Carrega os áudios
        this.load.audio("somCorreto", "assets/audio/correto.wav");
        this.load.audio("somErro", "assets/audio/incorreto.wav");

        //LUPA
        this.load.image('lupa', 'assets/mapas/lupa.png');
    }

    /**
     * @method create
     * @description Cria os elementos da cena, incluindo mapa interativo, texto da pergunta, botões e lógica de interação.
     */
    create() {
        // Variável para controlar se o usuário errou o clique nesta fase do mapa
        this.errouNestaFase = false;

        this.somCorreto = this.sound.add("somCorreto");
        this.somErro = this.sound.add("somErro");

        const L = this.scale.width; // Largura da tela
        const A = this.scale.height; // Altura da tela

        // Usa a chave dinâmica para criar a imagem
        this.mapa = this.add.image(2 * L / 3 + 100, A / 2, this.chaveMapa).setInteractive();
        this.mapa.enable = true;

        // Estilo de texto focado em acessibilidade/baixa visão
        this.texto = this.add.text(L / 10 - 100, A / 2, this.perguntaTexto, {

            fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }).setOrigin(0, 0.5).setInteractive(); // Interativo para a lupa

        this.lerTexto(this.perguntaTexto);
        this.texto.on('pointerdown', () => {
        this.lerTexto(this.perguntaTexto);
        });

        // Feedback visual
        this.correto = this.add.image(L / 2, A / 2, "correto").setVisible(false).setScale(1.3).setDepth(100);
        this.errado = this.add.image(L / 2, A / 2, "incorreto").setVisible(false).setScale(1.3).setDepth(100);

        // Botão de Voltar ao menu
        this.btVoltar = this.add.image(L/10 + 10, A/10 + 10, 'btvoltar').setScale(0.3).setInteractive();
        
        // --- FUNÇÃO MODULAR DA LUPA ---
        const configurarZoomLupa = (objeto, escalaOriginal) => {
            objeto.on('pointerover', () => {
                if (lupaMapaAtiva) {
                    objeto.setScale(escalaOriginal * 1.2); 
                }
            });

            objeto.on('pointerout', () => {
                objeto.setScale(escalaOriginal); 
            });
        };

        // Aplica o efeito de lupa nos objetos (Removido o btNext daqui também)
        configurarZoomLupa(this.mapa, 1.0); 
        configurarZoomLupa(this.texto, 1.0); 
        configurarZoomLupa(this.btVoltar, 0.3);

        // --- BOTÃO DA LUPA ---
        let botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        botaoLupa.on('pointerdown', () => {
             lupaMapaAtiva = !lupaMapaAtiva; 
    
             if (lupaMapaAtiva) {
                 botaoLupa.setAlpha(0.5); // Fica transparente para indicar que tá ligado
             } else {
                 botaoLupa.setAlpha(1); // Volta ao normal
                 
                 // lupa desligada = volta tudo ao tamanho original
                 this.mapa.setScale(1.0);
                 this.texto.setScale(1.0); 
                 this.btVoltar.setScale(0.3);
             }
        });

        // --- LÓGICA DO JOGO (INTERAÇÃO COM O MAPA) ---
        this.mapa.on("pointerdown", (pointer) => {
            // Se a lupa estiver ligada, bloqueia o clique para não registrar resposta sem querer
            if (lupaMapaAtiva) return;

            if (!this.mapa.enable) return; // Se o mapa está desativado sai da função

            // Pega o x e y do mapa
            const xLocal = pointer.x - this.mapa.x + (this.mapa.width * this.mapa.originX);
            const yLocal = pointer.y - this.mapa.y + (this.mapa.height * this.mapa.originY);

            // Pega o pixel da imagem correta do mapa
            const cor = this.textures.getPixel(xLocal, yLocal, this.chaveMapa);

            // Se a cor.g existe e está entre o min e o máx... 
            if (cor && cor.g > this.alvoCor.min && cor.g < this.alvoCor.max) {
                 this.somCorreto.play();
                 this.mapa.enable = false; // Desativa o mapa
                 this.correto.setVisible(true);

                 // --- LÓGICA DE ESTRELAS CORRIGIDA ---
                 let ganhouNesta = this.errouNestaFase ? 0 : 1;
                 this.estrelasAcumuladas = this.estrelasAcumuladas + ganhouNesta;

                 console.log("🎯 Acertou o mapa! Total de estrelas da fase: " + this.estrelasAcumuladas);

                 // Salva o resultado final no LocalStorage
                 localStorage.setItem(this.chaveFaseInicial, this.estrelasAcumuladas);
                 // ------------------------------------

                 // NOVA LÓGICA DE TRANSIÇÃO AUTOMÁTICA
                 // Espera 1,5 segundos (1500ms) e vai para a tela de resultados
                 this.time.delayedCall(1500, () => {
                     this.scene.start(this.proximaFase, {
                         estrelasAcumuladas: this.estrelasAcumuladas,
                         chaveFaseInicial: this.chaveFaseInicial
                     });
                 });

            } else {
                 this.somErro.play();
                 this.errouNestaFase = true; // Registra que errou para anular a estrela desta fase
                 this.errado.setVisible(true);
                 this.time.delayedCall(1500, () => this.errado.setVisible(false)); // Tempo para o feedback de incorreto mostrar na tela
            }
        });

        // Evento do botão voltar
        this.btVoltar.on('pointerdown', () => {
            if (!lupaMapaAtiva) {
                this.scene.start('MenuMaterias1');
            }
        });
    }

    // Função de leitura
    lerTexto(texto){

        speechSynthesis.cancel()

        // Remove quebra de linhas /n
        texto = texto
            .replace(/\n/g, " ")
            .replace(/\s+/g, " ")

        let fala = new SpeechSynthesisUtterance(texto)

        fala.lang = "pt-BR"
        fala.rate = 1.3
        fala.pitch = 1

        // Exatamente como feito no quiz-base: sincroniza o volume!
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1;

        speechSynthesis.speak(fala)
    }

}


