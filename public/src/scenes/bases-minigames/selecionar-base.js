/**
 * @class BaseSelecionar
 * @extends Phaser.Scene
 * @description Classe base para cenas de seleção e conexão, onde o jogador seleciona opções e as conecta a pontos no mapa.
 */

// Variável global para controle da lupa na cena de seleção (ativa/desativa zoom nos elementos)
let lupaSelecionarAtiva = false;

class BaseSelecionar extends Phaser.Scene {
    /**
     * Construtor da classe BaseSelecionar.
     * @param {string} chaveCena - Chave única da cena no Phaser.
     * @param {string} perguntaTexto - Texto da pergunta a ser exibida.
     * @param {Array<string>} opcoesTexto - Array com os textos das opções de resposta.
     * @param {string} chaveMapa - Chave da imagem do mapa.
     * @param {string} caminhoArquivo - Caminho do arquivo da imagem do mapa.
     * @param {Array<Array<number>>} tamanhos - Array com tamanhos [largura, altura] para cada botão.
     * @param {Array<Array<number>>} pontosPos - Array com posições [x, y] dos pontos no mapa.
     * @param {string} proximaFase - Chave da próxima cena após completar a fase.
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto; // Texto da pergunta
        this.opcoesTexto = opcoesTexto; // Textos das opções
        this.chaveMapa = chaveMapa; // Chave da imagem do mapa
        this.caminhoArquivo = caminhoArquivo; // Caminho do mapa
        this.tamanhos = tamanhos; // Tamanhos dos botões
        this.pontosPos = pontosPos; // Posições dos pontos
        this.proximaFase = proximaFase; // Próxima fase
    }

    /**
     * Método init: Recebe dados da cena anterior e inicializa variáveis de estado.
     * @param {object} data - Dados passados, incluindo estrelas acumuladas e chave da fase.
     */
    // --- AGORA RECEBE OS DADOS DA CENA ANTERIOR ---
    init(data) {
        this.idSelecionado = null; // ID do botão atualmente selecionado
        this.acertosAtuais = 0; // Número de acertos atuais
        this.errouNestaFase = false; // Flag para controlar se errou (perde estrela)

        // Garante que a lupa comece desativada
        lupaSelecionarAtiva = false;

        // Recebe estrelas acumuladas, padrão 0
        this.estrelasAcumuladas = (data && data.estrelasAcumuladas !== undefined) ? data.estrelasAcumuladas : 0;
        // Chave da fase inicial para salvar progresso
        this.chaveFaseInicial = (data && data.chaveFaseInicial) ? data.chaveFaseInicial : "QuizGeoFisica1";
    }

    /**
     * Método preload: Carrega os assets necessários para a cena de seleção.
     */
    preload() {
        this.load.image(this.chaveMapa, this.caminhoArquivo); // Carrega imagem do mapa
        this.load.image("corretoFinal", "assets/correto-novo.png"); // Imagem de vitória
        this.load.image("pontoBranco", "assets/bolinha.png"); // Bolinha branca para pontos
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png'); // Botão voltar

        this.load.audio("somCorreto", "assets/audio/correto.wav"); // Som de acerto
        this.load.audio("somErro", "assets/audio/incorreto.wav"); // Som de erro
        this.load.image('lupa', 'assets/mapas/lupa.png'); // Imagem da lupa
    }

    /**
     * Método create: Cria todos os elementos da cena, incluindo mapa, botões, pontos e controles de acessibilidade.
     */
    create() {
        // Variável de controle de cliques (segurança extra)
        this.podeClicar = true;

        // Obtém dimensões da tela
        const largura = this.scale.width;
        const altura = this.scale.height;

        // Cria container para o mapa e centraliza
        this.mapaContainer = this.add.container(largura * 0.35, altura * 0.55);

        // Adiciona imagem do mapa interativa dentro do container
        this.mapaImg = this.add.image(0, 0, this.chaveMapa).setScale(0.9).setInteractive();
        this.mapaContainer.add(this.mapaImg);

        // Adiciona imagem de vitória (inicialmente invisível), com setInteractive para bloquear cliques
        this.imgVitoria = this.add.image(largura / 2, altura / 2, "corretoFinal")
            .setDisplaySize(largura, altura).setDepth(100).setInteractive().setVisible(false);

        // Define estilo do texto da pergunta
        const stylePergunta = {
            fontFamily: 'Montserrat', fontSize: '66px', fontStyle: 'bold',
            color: '#283b94', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        // Define estilo do texto dos botões
        const styleBotao = {
            fontFamily: 'Montserrat', fontSize: '40px', fontStyle: 'bold',
            color: '#ffffff', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        // Adiciona texto da pergunta no topo
        this.textoPergunta = this.add.text(largura / 2, 100, this.perguntaTexto, stylePergunta)
            .setOrigin(0.5).setInteractive();

        // Chama leitura de voz da pergunta
        this.lerTexto(this.perguntaTexto);
        // Evento para reler ao clicar
        this.textoPergunta.on('pointerdown', () => {
            if (!this.podeClicar) return; // Evita clicar se a tela de vitória estiver ativa
            this.lerTexto(this.perguntaTexto);
        });

        // Define posições dos botões à direita da tela
        const posBotoes = [[1420, 300], [1420, 450], [1420, 600], [1420, 750], [1420, 900]];

        // Arrays para armazenar botões e bolinhas
        this.botoesObjetos = [];
        this.bolinhasMapa = [];

        // Loop para criar botões e pontos
        for (let i = 0; i < this.opcoesTexto.length; i++) {
            // Cria container para cada botão
            let btnContainer = this.add.container(posBotoes[i][0], posBotoes[i][1]);

            // Desenha background do botão
            let bg = this.add.graphics();
            this.desenharBotao(bg, i, 0x283b94); // Azul inicial

            // Adiciona texto do botão
            let txt = this.add.text(0, 0, this.opcoesTexto[i], {
                ...styleBotao,
                wordWrap: { width: this.tamanhos[i][0] - 40 } // Quebra de linha
            }).setOrigin(0.5);

            // Adiciona background e texto ao container
            btnContainer.add([bg, txt]);

            // Define área de hit interativa retangular
            const hitArea = new Phaser.Geom.Rectangle(-this.tamanhos[i][0] / 2, -this.tamanhos[i][1] / 2, this.tamanhos[i][0], this.tamanhos[i][1]);
            btnContainer.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

            // Armazena referência ao botão
            this.botoesObjetos.push({ container: btnContainer, graphics: bg });

            // Cria bolinha no mapa na posição especificada
            let bolinha = this.add.image(this.pontosPos[i][0], this.pontosPos[i][1], "pontoBranco")
                .setInteractive({ useHandCursor: true }).setScale(1);

            // Adiciona bolinha ao container do mapa
            this.mapaContainer.add(bolinha);
            this.bolinhasMapa.push(bolinha);

            // Eventos de clique: selecionar botão ou verificar conexão
            btnContainer.on('pointerdown', () => this.selecionarBotao(i));
            bolinha.on('pointerdown', () => this.verificarConexao(i));

            // Configura zoom da lupa para botão (escala dinâmica baseada em seleção)
            this.configurarZoomLupa(btnContainer, () => (this.idSelecionado === i ? 1.2 : 1.0), 1.3);
            // Configura zoom para bolinha
            this.configurarZoomLupa(bolinha, 1.0, 1.3);
        }

        // Adiciona botão voltar
        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            if (!this.podeClicar) return; // Trava o botão de voltar no fim do jogo
            lupaSelecionarAtiva = false; // Desliga lupa ao sair
            speechSynthesis.cancel(); // Cancela fala
            this.scene.start('MenuMaterias1'); // Volta ao menu
        });

        // Configura zoom da lupa para elementos fixos
        this.configurarZoomLupa(this.textoPergunta, 1.0, 1.3);
        this.configurarZoomLupa(this.btVoltar, 0.3, 1.3);
        this.configurarZoomLupa(this.mapaImg, 0.9, 1.1);

        // Adiciona botão da lupa para acessibilidade
        this.botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        this.botaoLupa.on('pointerdown', () => {
            if (!this.podeClicar) return; // Trava a lupa no fim do jogo
            lupaSelecionarAtiva = !lupaSelecionarAtiva; // Alterna estado

            if (lupaSelecionarAtiva) {
                this.botaoLupa.setAlpha(0.5); // Indica ativo
            } else {
                this.botaoLupa.setAlpha(1); // Indica inativo
                // Restaura escalas originais
                this.textoPergunta.setScale(1.0);
                this.btVoltar.setScale(0.3);
                this.mapaImg.setScale(0.9);

                this.bolinhasMapa.forEach(bolinha => bolinha.setScale(1.0));
                this.botoesObjetos.forEach((obj, idx) => {
                    if (this.idSelecionado !== idx) {
                        obj.container.setScale(1.0);
                    }
                });
            }
        });
    }

    /**
     * Método lerTexto: Utiliza síntese de voz para ler o texto fornecido.
     * @param {string} texto - Texto a ser lido em voz alta.
     */
    lerTexto(texto){
        speechSynthesis.cancel(); // Cancela fala anterior
        texto = texto.replace(/\n/g, " ").replace(/\s+/g, " "); // Limpa texto
        let fala = new SpeechSynthesisUtterance(texto); // Cria objeto de fala
        fala.lang = "pt-BR"; // Idioma português brasileiro
        fala.rate = 1.3; // Velocidade
        fala.pitch = 1; // Tom
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1; // Volume
        speechSynthesis.speak(fala); // Executa fala
    }

    /**
     * Método configurarZoomLupa: Configura o efeito de zoom nos elementos quando a lupa está ativa.
     * @param {Phaser.GameObjects.GameObject} objeto - Objeto a ser afetado.
     * @param {number|function} escalaBase - Escala base (número ou função que retorna número).
     * @param {number} multiplicadorZoom - Multiplicador para o zoom (padrão 1.2).
     */
    configurarZoomLupa(objeto, escalaBase, multiplicadorZoom = 1.2) {
        objeto.on('pointerover', () => {
            if (lupaSelecionarAtiva) {
                // Calcula escala base (se for função, chama; senão usa valor)
                let base = typeof escalaBase === 'function' ? escalaBase() : escalaBase;
                objeto.setScale(base * multiplicadorZoom); // Aplica zoom
            }
        });
        objeto.on('pointerout', () => {
            let base = typeof escalaBase === 'function' ? escalaBase() : escalaBase;
            objeto.setScale(base); // Restaura escala
        });
    }

    /**
     * Método desenharBotao: Desenha o background retangular arredondado do botão.
     * @param {Phaser.GameObjects.Graphics} graphics - Objeto gráfico para desenhar.
     * @param {number} indice - Índice do botão para obter tamanho.
     * @param {number} cor - Cor em formato hexadecimal.
     */
    desenharBotao(graphics, indice, cor) {
        graphics.clear(); // Limpa gráficos anteriores
        graphics.fillStyle(cor, 1); // Define cor e opacidade
        // Desenha retângulo arredondado centralizado
        graphics.fillRoundedRect(-this.tamanhos[indice][0] / 2, -this.tamanhos[indice][1] / 2, this.tamanhos[indice][0], this.tamanhos[indice][1], 30);
    }

    /**
     * Método selecionarBotao: Seleciona um botão, destacando-o visualmente.
     * @param {number} indice - Índice do botão a ser selecionado.
     */
    selecionarBotao(indice) {
        if (!this.podeClicar) return; // Trava interações

        // Restaura escala de todos os botões
        this.botoesObjetos.forEach((obj) => {
            if (obj.container.input && obj.container.input.enabled) {
                obj.container.setScale(1.0);
            }
        });

        // Define botão selecionado e destaca
        this.idSelecionado = indice;
        this.botoesObjetos[indice].container.setScale(1.2);
    }

    /**
     * Método verificarConexao: Verifica se a conexão entre botão selecionado e bolinha é correta.
     * @param {number} indiceBolinha - Índice da bolinha clicada.
     */
    verificarConexao(indiceBolinha) {
        if (!this.podeClicar) return; // Trava interações
        if (this.idSelecionado === null) return; // Se nenhum botão selecionado, ignora

        // Obtém referências ao botão e bolinha ativos
        let btnAtivo = this.botoesObjetos[this.idSelecionado];
        let bolinhaAtiva = this.bolinhasMapa[indiceBolinha];

        if (this.idSelecionado === indiceBolinha) { // Conexão correta
            this.sound.play("somCorreto"); // Toca som de acerto

            // Muda cor do botão para verde e desabilita
            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x28a745);
            btnAtivo.container.setScale(1.0);
            btnAtivo.container.disableInteractive();
            // Muda cor da bolinha para verde e desabilita
            bolinhaAtiva.setTint(0x00ff00).disableInteractive();

            // Incrementa acertos
            this.acertosAtuais++;
            this.idSelecionado = null; // Reseta seleção
            // Se todos os acertos, finaliza fase
            if (this.acertosAtuais === this.opcoesTexto.length) this.finalizar();
        } else { // Conexão incorreta
            this.sound.play("somErro"); // Toca som de erro

            // --- REGISTRA O ERRO PARA PERDER A ESTRELA DESTA FASE ---
            this.errouNestaFase = true; // Marca erro

            // Muda cor do botão para vermelho temporariamente
            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0xff0000);
            bolinhaAtiva.setTint(0xff0000); // Muda cor da bolinha para vermelho

            // Desabilita input temporariamente
            this.input.enabled = false;
            // Após 1 segundo, restaura cores e reabilita
            this.time.delayedCall(1000, () => {
                this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x283b94); // Volta ao azul
                btnAtivo.container.setScale(1.0);
                bolinhaAtiva.clearTint(); // Remove tint da bolinha
                this.idSelecionado = null; // Reseta seleção
                this.input.enabled = true; // Reabilita input
            });
        }
    }

    /**
     * Método finalizar: Finaliza a fase, salva progresso e avança para a próxima cena.
     */
    finalizar() {
        this.podeClicar = false; // Desativa qualquer clique do usuário no final
        speechSynthesis.cancel(); // Cancela fala

        // Calcula estrelas ganhas: 0 se errou, 1 se não
        let ganhouNesta = this.errouNestaFase ? 0 : 1;
        let novoTotal = this.estrelasAcumuladas + ganhouNesta;

        // Salva no localStorage
        localStorage.setItem(this.chaveFaseInicial, novoTotal);

        // Mostra imagem de vitória
        this.imgVitoria.setVisible(true);

        // --- PASSA OS DADOS PARA A TELA DE RESULTADOS ---
        // Após 2 segundos, avança para próxima fase
        this.time.delayedCall(2000, () => {
            lupaSelecionarAtiva = false; // Desliga a lupa antes de ir para a próxima fase
            this.scene.start(this.proximaFase, {
                estrelasAcumuladas: novoTotal,
                chaveFaseInicial: this.chaveFaseInicial
            });
        });
    }
}