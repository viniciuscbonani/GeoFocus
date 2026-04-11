/**
 * @class BaseQuiz
 * @extends Phaser.Scene
 * @description Classe base para cenas de quiz, gerenciando perguntas, respostas múltipla escolha, feedback e acessibilidade (lupa).
 */

// Variável global para controle da lupa no quiz (ativa/desativa zoom nos elementos)
let lupaQuizAtiva = false;

class BaseQuiz extends Phaser.Scene {

    /**
     * Construtor da classe BaseQuiz.
     * @param {string} chaveCena - Identificador único da cena no Phaser (ex: "MobilidadeSustentavel", "ClimaEquatorial").
     *                            Usado para ativar/desativar e referenciar a cena durante o jogo.
     * @param {string} perguntaTexto - Pergunta exibida em tela e lida em voz alta via síntese de fala.
     *                                Exemplo: "QUAL DAS ALTERNATIVAS DEFINE CORRETAMENTE...?"
     * @param {Array<string>} respostasTexto - Array com exatamente 4 textos de resposta (múltipla escolha).
     *                                        Exemplo: ["Opção A", "Opção B", "Opção C", "Opção D"]
     * @param {number} respostaCorreta - Índice (0-3) indicando qual resposta é correta.
     *                                  0 = primeira resposta, 1 = segunda, 2 = terceira, 3 = quarta.
     *                                  Exemplo: respostaCorreta = 2 significa que respostasTexto[2] é a resposta certa.
     * @param {Array<Array<number>>} tamanhos - Array com 4 subarrays [largura, altura] dos botões de resposta.
     *                                         Exemplo: [[400, 150], [400, 150], [400, 150], [400, 150]]
     *                                         Define dimensões de cada botão (pode variar por resposta).
     * @param {string} proximaFase - Chave da cena seguinte após resposta correta (ex: "ResultadoQuizGeoFisica1").
     *                              Define para onde o jogador vai após acertar a pergunta.
     */
    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(chaveCena); // Chama o construtor da classe pai Phaser.Scene

        // Atribui os parâmetros às propriedades da instância
        this.perguntaTexto = perguntaTexto; // Texto da pergunta
        this.respostasTexto = respostasTexto; // Textos das respostas
        this.respostaCorreta = respostaCorreta; // Índice da resposta correta
        this.proximaFase = proximaFase; // Cena seguinte
        this.tamanhos = tamanhos; // Tamanhos dos botões
    }

    /**
     * Método init: Recebe dados da cena anterior e inicializa variáveis.
     * @param {object} data - Dados passados ao iniciar a cena (estrelas acumuladas, chave da fase).
     */
    // --- RECEBE OS DADOS DA CENA ANTERIOR ---
    init(data) {
        // Garante que a lupa comece desativada toda vez que a cena for iniciada
        lupaQuizAtiva = false;
        // Recebe estrelas acumuladas da cena anterior, padrão 0 se não houver
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0;
        // Chave da fase inicial para salvar progresso no localStorage
        this.chaveFaseInicial = data.chaveFaseInicial || this.scene.key;
    }

    /**
     * Método preload: Carrega os assets necessários para a cena do quiz.
     */
    preload(){
        // Carrega imagens de feedback
        this.load.image("correto", "assets/correto-novo.png"); // Imagem de resposta correta
        this.load.image("incorreto", "assets/incorreto-novo.png"); // Imagem de resposta incorreta
        // Carrega script do Google Fonts para fontes web
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');
        // Carrega botão de voltar
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        // Carrega sons de feedback
        this.load.audio("somCorreto", "assets/audio/correto.wav"); // Som de resposta correta
        this.load.audio("somErro", "assets/audio/incorreto.wav"); // Som de resposta incorreta
        // Carrega imagem da lupa para acessibilidade
        this.load.image('lupa', 'assets/mapas/lupa.png');
    }

    /**
     * Método create: Cria e configura todos os elementos da cena do quiz.
     */
    create(){
        // Flags para controlar estado do jogo
        this.errouNestaPergunta = false; // Se o jogador errou nesta pergunta
        this.podeClicar = true; // Se é possível clicar (bloqueia durante feedback)

        // Adiciona sons à cena
        this.somCorreto = this.sound.add("somCorreto");
        this.somErro = this.sound.add("somErro");

        // Obtém dimensões da tela
        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;

        // Adiciona imagem de feedback correto (inicialmente invisível)
        // .setInteractive() para bloquear cliques atrás do feedback
        this.Correto = this.add.image(larguraDaTela/2, alturaDaTela/2, "correto")
            .setDisplaySize(larguraDaTela, alturaDaTela) // Tamanho total da tela
            .setDepth(30) // Profundidade alta para ficar acima de outros elementos
            .setInteractive() // Torna interativo para capturar cliques
            .setVisible(false); // Inicialmente invisível

        // Adiciona imagem de feedback incorreto (inicialmente invisível)
        this.incorreto = this.add.image(larguraDaTela/2, alturaDaTela/2, "incorreto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setInteractive()
            .setVisible(false);

        // Define estilos de texto para as respostas (fundo azul, texto branco)
        const quizTextStyle = {
            fontFamily: 'Montserrat', fontSize: '60px', fontStyle: 'bold',
            color: '#ffffff', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        // Define estilo de texto para a pergunta (azul escuro)
        const quizTextStyle2 = {
            fontFamily: 'Montserrat', fontSize: '66px', fontStyle: 'bold',
            color: '#283b94', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        // Adiciona texto da pergunta no topo da tela
        this.textoPergunta = this.add.text(960, 200, this.perguntaTexto, quizTextStyle2)
            .setOrigin(0.5) // Centraliza o texto
            .setInteractive(); // Torna clicável para leitura de voz

        // Chama função para ler a pergunta em voz alta
        this.lerTexto(this.perguntaTexto);
        // Evento para reler a pergunta ao clicar
        this.textoPergunta.on('pointerdown', () => {
            if (!this.podeClicar) return; // Evita leitura se feedback ativo
            this.lerTexto(this.perguntaTexto);
        });

        // Define posições fixas para os 4 botões de resposta (2x2 grid)
        const pos = [
            [500,500], [1420,500], [500,800], [1420,800]
        ];

        // Arrays para armazenar objetos gráficos e textos
        let objetos = []; // Para containers
        this.textosRespostas = []; // Apenas os textos das respostas
        // Guarda containers para restaurar zoom ao desligar a lupa
        this.botoesRespostas = [];

        // Loop para criar os 4 botões de resposta
        for(let i=0; i<4; i++){
            // Cria um container centralizado na posição do botão
            // O container agrupa bg + txt e escala os dois juntos pelo centro
            let container = this.add.container(pos[i][0], pos[i][1]);

            // Cria background com bordas arredondadas usando Graphics
            // As coordenadas são relativas ao container (centro = 0,0)
            let bg = this.add.graphics();
            bg.fillStyle(0x283b94, 1); // Cor azul
            bg.fillRoundedRect(
                -this.tamanhos[i][0] / 2, -this.tamanhos[i][1] / 2, // Posição relativa ao centro do container
                this.tamanhos[i][0], this.tamanhos[i][1], 30 // Largura, altura, raio dos cantos arredondados
            );

            // Adiciona texto da resposta relativo ao centro do container
            let txt = this.add.text(0, 0, this.respostasTexto[i], {
                ...quizTextStyle, // Estilo base
                wordWrap: { width: this.tamanhos[i][0] - 60 }, // Quebra de linha
                fixedWidth: this.tamanhos[i][0] - 60, align: 'center' // Largura fixa
            }).setOrigin(0.5); // Centralizado dentro do container

            // Adiciona bg e txt ao container
            container.add([bg, txt]);

            // Torna o container interativo com a área do botão
            container.setInteractive(
                new Phaser.Geom.Rectangle(
                    -this.tamanhos[i][0] / 2, -this.tamanhos[i][1] / 2,
                    this.tamanhos[i][0], this.tamanhos[i][1]
                ), Phaser.Geom.Rectangle.Contains
            );

            // Armazena objetos para possível manipulação futura
            objetos.push(container);
            this.textosRespostas.push(txt); // Apenas textos para referência
            // Salva o container para restaurar zoom ao desligar a lupa
            this.botoesRespostas.push(container);

            // Evento de clique no container: chama verificarResposta
            container.on('pointerdown', () => this.verificarResposta(i, objetos));

            // Zoom da lupa: escala o container inteiro pelo centro, sem sair do lugar
            // bg e txt escalam juntos pois estão dentro do mesmo container
            container.on('pointerover', () => {
                if (!lupaQuizAtiva) return;
                container.setScale(1.35); // Aumenta container inteiro (bg + txt) pelo centro
            });
            container.on('pointerout', () => {
                container.setScale(1.0); // Restaura tamanho original
            });
        }

        // Adiciona botão de voltar no canto superior esquerdo
        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive().setDepth(10);

        // Evento de clique no botão voltar
        this.btVoltar.on('pointerdown', () => {
            if (!this.podeClicar) return; // Impede voltar durante feedback
            lupaQuizAtiva = false; // Desliga lupa antes de sair
            speechSynthesis.cancel(); // Cancela fala em andamento
            this.scene.start('MenuMaterias1'); // Volta ao menu de matérias
        });

        // Configura zoom da lupa para pergunta e botão voltar
        this.configurarZoomLupa(this.textoPergunta, 1.0);
        this.configurarZoomLupa(this.btVoltar, 0.3);

        // Adiciona botão da lupa para acessibilidade (ativar/desativar zoom)
        this.botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        // Evento de clique na lupa
        this.botaoLupa.on('pointerdown', () => {
             if (!this.podeClicar) return; // Bloqueia durante feedback
             lupaQuizAtiva = !lupaQuizAtiva; // Alterna estado
             if (lupaQuizAtiva) {
                 this.botaoLupa.setAlpha(0.5); // Indica ativo (semi-transparente)
             } else {
                 this.botaoLupa.setAlpha(1); // Indica inativo
                 // Restaura escalas originais de todos os elementos
                 this.textoPergunta.setScale(1.0);
                 this.btVoltar.setScale(0.3);
                 // Restaura escala de todos os containers ao desligar a lupa
                 this.botoesRespostas.forEach(container => {
                     container.setScale(1.0);
                 });
             }
        });
    }

    /**
     * Método lerTexto: Utiliza síntese de voz para ler o texto fornecido.
     * @param {string} texto - Texto a ser lido em voz alta.
     */
    lerTexto(texto){
        speechSynthesis.cancel(); // Cancela qualquer fala anterior
        texto = texto.replace(/\n/g, " ").replace(/\s+/g, " "); // Limpa quebras de linha e espaços extras
        let fala = new SpeechSynthesisUtterance(texto); // Cria objeto de fala
        fala.lang = "pt-BR"; // Define idioma português brasileiro
        fala.rate = 1.3; // Velocidade da fala
        fala.pitch = 1; // Tom da voz
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1; // Volume baseado no som do jogo
        speechSynthesis.speak(fala); // Executa a fala
    }

    /**
     * Método configurarZoomLupa: Configura o efeito de zoom nos elementos quando a lupa está ativa.
     * @param {Phaser.GameObjects.GameObject} objeto - Objeto a ser afetado pelo zoom.
     * @param {number} escalaOriginal - Escala original do objeto.
     */
    configurarZoomLupa(objeto, escalaOriginal) {
        // Evento ao passar o mouse: aumenta escala se lupa ativa
        objeto.on('pointerover', () => {
            if (lupaQuizAtiva) objeto.setScale(escalaOriginal * 1.35);
        });
        // Evento ao tirar o mouse: restaura escala original
        objeto.on('pointerout', () => {
            objeto.setScale(escalaOriginal);
        });
    }

    /**
     * Método verificarResposta: Verifica se a resposta clicada é correta e aplica feedback.
     * @param {number} indice - Índice da resposta clicada (0-3).
     * @param {Array} objetos - Array com containers dos botões.
     */
    verificarResposta(indice, objetos){
        // Agora os botões de resposta podem ser clicados com a lupa ligada
        if (!this.podeClicar) return; // Bloqueia se feedback ativo

        if(indice === this.respostaCorreta){ // Resposta correta
            this.podeClicar = false; // Bloqueia cliques
            this.somCorreto.play(); // Toca som de correto
            this.Correto.setVisible(true); // Mostra feedback

            // Calcula estrelas ganhas: 0 se errou antes, 1 se não
            let ganhouNesta = this.errouNestaPergunta ? 0 : 1;
            let novoTotal = this.estrelasAcumuladas + ganhouNesta;

            // Salva no localStorage
            localStorage.setItem(this.chaveFaseInicial, novoTotal);

            // Após 1.5s, avança para próxima fase
            this.time.delayedCall(1500, () => {
                lupaQuizAtiva = false; // Desliga lupa
                this.scene.start(this.proximaFase, {
                    estrelasAcumuladas: novoTotal,
                    chaveFaseInicial: this.chaveFaseInicial
                });
            });

        } else { // Resposta incorreta
            this.podeClicar = false; // Bloqueia cliques
            this.errouNestaPergunta = true; // Marca que errou
            this.somErro.play(); // Toca som de erro
            this.incorreto.setVisible(true); // Mostra feedback

            // Após 1.5s, oculta feedback e permite tentar novamente
            this.time.delayedCall(1500, () => {
                this.incorreto.setVisible(false);
                this.podeClicar = true;
            });
        }
    }
}