/**
 * @class BaseMenuFases
 * @extends Phaser.Scene
 * @description Classe base para menus de seleção de fases, exibindo título, botões para diferentes quizzes, sistema de estrelas.
 */

class BaseMenuFases extends Phaser.Scene {

    /**
     * Construtor da classe BaseMenuFases.
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} tipoMenu - O título do menu a ser exibido.
     * @param {string} caminhoBt1 - Chave da cena para o botão 1 (fase 1).
     * @param {string} caminhoBt2 - Chave da cena para o botão 2 (fase 2).
     * @param {string} caminhoBt3 - Chave da cena para o botão 3 (fase 3).
     * @param {number} [nPagina] - Número da página (opcional, para menus paginados).
     * @description Inicializa o menu base de fases com parâmetros específicos.
     */
    constructor(chaveCena, tipoMenu, caminhoBt1, caminhoBt2, caminhoBt3, nPagina) {
        super(chaveCena);
        this.chaveCena = chaveCena; // Chave da cena atual
        this.tipoMenu = tipoMenu; // Título do menu
        this.caminhoBt1 = caminhoBt1; // Cena da fase 1
        this.caminhoBt2 = caminhoBt2; // Cena da fase 2
        this.caminhoBt3 = caminhoBt3; // Cena da fase 3
        this.nPagina = nPagina; // Número da página (se aplicável)
    }

    /**
     * Método preload: Carrega os assets necessários para o menu.
     */
    preload() {
        this.load.image('bot1', 'assets/botoes/bot-1.png'); // Botão da fase 1
        this.load.image('bot2', 'assets/botoes/bot-2.png'); // Botão da fase 2
        this.load.image('bot3', 'assets/botoes/bot-3.png'); // Botão da fase 3
        this.load.image('estrela', 'assets/estrelas/estrela.png'); // Imagem de estrela preenchida
        this.load.image('estrela-vazia', 'assets/estrelas/estrela-vazia.png'); // Imagem de estrela vazia
    }

    /**
     * Método create: Cria os elementos da cena do menu, configura botões, estrelas e lógica de desbloqueio.
     */
    create() {
        const largura = this.cameras.main.width; // Largura da câmera/tela
        const altura = this.cameras.main.height; // Altura da câmera/tela

        // Define o estilo do texto para o título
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
        };

        // --- ELEMENTOS E BOTÕES INTERATIVOS ---
        // Adiciona o texto do título do menu
        this.tituloText = this.add.text(largura / 2, altura / 10, this.tipoMenu, this.styleText)
            .setOrigin(0.5) // Centraliza o texto
            .setInteractive(); // Torna interativo (para possível leitura de voz)

        // Adiciona botão de voltar
        this.btVoltar = this.add.image(largura / 10 + 10, altura / 10 + 10, 'btvoltar')
            .setScale(0.3) // Escala reduzida
            .setInteractive(); // Torna clicável

        // Define posições dos botões das fases
        const posBt1X = largura / 6; // Posição X do botão 1
        const posBt2X = 3 * largura / 6; // Posição X do botão 2
        const posBt3X = 5 * largura / 6; // Posição X do botão 3
        const posBtsY = altura / 1.75; // Posição Y comum para todos os botões

        // Adiciona os botões das fases
        this.bt1 = this.add.image(posBt1X, posBtsY, 'bot1').setScale(0.8).setInteractive();
        this.bt2 = this.add.image(posBt2X, posBtsY, 'bot2').setScale(0.8).setInteractive();
        this.bt3 = this.add.image(posBt3X, posBtsY, 'bot3').setScale(0.8).setInteractive();

        // --- VERIFICAÇÃO DE DESBLOQUEIO ---
        // Obtém estrelas das fases anteriores do localStorage
        const estrelasF1 = parseInt(localStorage.getItem(this.caminhoBt1)) || 0; // Estrelas da fase 1
        const estrelasF2 = parseInt(localStorage.getItem(this.caminhoBt2)) || 0; // Estrelas da fase 2

        // Lógica de bloqueio: fase 2 precisa de 2 estrelas na fase 1, fase 3 precisa de 2 em ambas
        const fase2Bloqueada = estrelasF1 < 2; // Fase 2 bloqueada se menos de 2 estrelas na 1
        const fase3Bloqueada = estrelasF1 < 2 || estrelasF2 < 2; // Fase 3 bloqueada se não cumprir requisitos

        // Função para aplicar visual de bloqueio (escurece o botão)
        const aplicarBloqueio = (botao, posX, posY, bloqueado) => {
            if (bloqueado) {
                botao.setTint(0x555555); // Aplica tom cinza para indicar bloqueio
                // Nota: Emoji de cadeado removido para manter apenas visual simples
            }
        };

        // Aplica bloqueio visual aos botões 2 e 3 se necessário
        aplicarBloqueio(this.bt2, posBt2X, posBtsY, fase2Bloqueada);
        aplicarBloqueio(this.bt3, posBt3X, posBtsY, fase3Bloqueada);

        // --- SISTEMA DE ESTRELAS ---
        // Função para desenhar estrelas acima de cada botão baseado no progresso salvo
        const desenharEstrelas = (x, y, idFase) => {
            const estrelasGanhas = parseInt(localStorage.getItem(idFase)) || 0; // Número de estrelas ganhas na fase

            const espacamento = 150; // Espaçamento entre estrelas
            const inicioX = x - espacamento; // Posição inicial X das estrelas (centralizadas)
            const posicaoYEstrelas = y - 200; // Posição Y das estrelas (acima do botão)

            // Loop para criar até 3 estrelas
            for (let i = 0; i < 3; i++) {
                // Define se a estrela é preenchida ou vazia
                let tipoEstrela = (i < estrelasGanhas) ? 'estrela' : 'estrela-vazia';
                // Adiciona a imagem da estrela
                let imagemEstrela = this.add.image(inicioX + (i * espacamento), posicaoYEstrelas, tipoEstrela);

                // Ajusta escala: estrelas preenchidas menores, vazias maiores para destaque
                if (tipoEstrela === 'estrela') {
                    imagemEstrela.setScale(0.08);
                } else {
                    imagemEstrela.setScale(0.6);
                }
            }
        };

        // Desenha estrelas para cada fase
        desenharEstrelas(posBt1X, posBtsY, this.caminhoBt1);
        desenharEstrelas(posBt2X, posBtsY, this.caminhoBt2);
        desenharEstrelas(posBt3X, posBtsY, this.caminhoBt3);

        // --- CLIQUES NOS BOTÕES ---
        // Evento de clique no botão 1: sempre acessível
        this.bt1.on('pointerdown', () => {
            this.scene.start(this.caminhoBt1); // Inicia a cena da fase 1
        });

        // Evento de clique no botão 2: só se desbloqueado
        this.bt2.on('pointerdown', () => {
            if (!fase2Bloqueada) { // Verifica se não está bloqueada
                this.scene.start(this.caminhoBt2); // Inicia a cena da fase 2
            }
            // Se bloqueada, não faz nada
        });

        // Evento de clique no botão 3: só se desbloqueado
        this.bt3.on('pointerdown', () => {
            if (!fase3Bloqueada) { // Verifica se não está bloqueada
                this.scene.start(this.caminhoBt3); // Inicia a cena da fase 3
            }
            // Se bloqueada, não faz nada
        });

        // Evento de clique no botão voltar: volta para o menu apropriado baseado na chave da cena
        this.btVoltar.on('pointerdown', () => {
            if (this.chaveCena === "menuGeoFisica" || this.chaveCena === "menuEspacoUrbano" || this.chaveCena === "menuGeopolitica") {
                this.scene.start("MenuMaterias1"); // Volta para menu de matérias 1
            } else {
                this.scene.start("MenuMaterias2"); // Volta para menu de matérias 2
            }
        });
    }

    /**
     * Método update: Chamado a cada frame, mas vazio neste caso (não há lógica contínua).
     */
    update() {
        // Método vazio, sem lógica de atualização contínua
    }
}