/**
 * @class BaseSelecionar
 * @extends Phaser.Scene
 */
class BaseSelecionar extends Phaser.Scene {
    /**
     * @constructor
     * @param {string} chaveCena - A chave única da cena no Phaser.
     * @param {string} perguntaTexto - O texto da pergunta a ser exibida.
     * @param {string} caminhoArquivo - Caminho para o arquivo da imagem do mapa.
     * @param {string} proximaFase - Chave da próxima cena após acerto.
     * @param {string} [menuFases] - Chave do menu de fases (opcional).
     * @description Inicializa a cena base do mapa com parâmetros específicos.
     * @param {Array} pontosPos - Coordenadas das bolinhas [[x, y], [x, y]...]
     */
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase,) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto;
        this.opcoesTexto = opcoesTexto;
        this.chaveMapa = chaveMapa;
        this.caminhoArquivo = caminhoArquivo;
        this.tamanhos = tamanhos;
        this.pontosPos = pontosPos; // Coordenadas geográficas das bolinhas
        this.proximaFase = proximaFase;

        // Estado da lógica
        this.idSelecionado = null;
        this.acertosAtuais = 0;
    }

    preload() {
        this.load.image(this.chaveMapa, this.caminhoArquivo);
        this.load.image("corretoFinal", "assets/correto-novo.png");
        this.load.image("pontoBranco", "assets/bolinha.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.audio("somCorreto", "assets/audio/correto.wav");
        this.load.audio("somErro", "assets/audio/incorreto.wav");
    }

    create() {
        const largura = this.scale.width;
        const altura = this.scale.height;

        // Criam o container na posição onde o mapa deve ficar
        this.mapaContainer = this.add.container(largura * 0.35, altura * 0.55);

        // Adiciona a imagem do mapa NO CONTAINER. 
        // A posição (0, 0) significa que o centro do mapa coincide com o centro do container.
        let mapaImg = this.add.image(0, 0, this.chaveMapa).setScale(0.9);
        this.mapaContainer.add(mapaImg);

        // Imagem de Vitória (Final)
        this.imgVitoria = this.add.image(largura / 2, altura / 2, "corretoFinal")
            .setDisplaySize(largura, altura).setDepth(100).setVisible(false);

        // Estilos de Texto
        const stylePergunta = {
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

        const styleBotao = {
            fontFamily: 'Montserrat',
            fontSize: '40px',
            fontStyle: 'bold',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        this.add.text(largura / 2, 100, this.perguntaTexto, stylePergunta).setOrigin(0.5);

        // Posições dos botões (Lado direito)
        const posBotoes = [[1420, 300], [1420, 450], [1420, 600], [1420, 750], [1420, 900]];

        // --- INICIALIZAÇÃO DOS ARRAYS (Importante para evitar o erro de undefined) ---
        this.botoesObjetos = [];
        this.bolinhasMapa = [];

        for (let i = 0; i < this.opcoesTexto.length; i++) {
            let btnContainer = this.add.container(posBotoes[i][0], posBotoes[i][1]);

            let bg = this.add.graphics();
            this.desenharBotao(bg, i, 0x283b94);

            const hitArea = new Phaser.Geom.Rectangle(-this.tamanhos[i][0] / 2, -this.tamanhos[i][1] / 2, this.tamanhos[i][0], this.tamanhos[i][1]);
            bg.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

            let txt = this.add.text(0, 0, this.opcoesTexto[i], {
                ...styleBotao,
                wordWrap: { width: this.tamanhos[i][0] - 40 }
            }).setOrigin(0.5);

            btnContainer.add([bg, txt]);

            // Guardamos as referências necessárias
            this.botoesObjetos.push({ container: btnContainer, graphics: bg });

            // CRIAÇÃO DA BOLINHA NO MAPA
            // Ex: [0, 0] seria exatamente no meio do mapa.
            let bolinha = this.add.image(this.pontosPos[i][0], this.pontosPos[i][1], "pontoBranco")
                .setInteractive({ useHandCursor: true })
                .setScale(1);

            this.mapaContainer.add(bolinha); // ADICIONA NO CONTAINER
            this.bolinhasMapa.push(bolinha);

            // LÓGICA DE INTERAÇÃO

            // Clique no Texto/Botão
            bg.on('pointerdown', () => {
                this.selecionarBotao(i);
            });

            // Clique na Bolinha
            bolinha.on('pointerdown', () => {
                this.verificarConexao(i);
            });
        }

        // Botão Voltar
        this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive().on('pointerdown', () => {
            this.scene.start('MenuMaterias1');
        });

        this.input.on('pointerdown', (pointer) => {
            let relX = pointer.x - this.mapaContainer.x;
            let relY = pointer.y - this.mapaContainer.y;
            console.log(`Ponto clicado: [${relX.toFixed(0)}, ${relY.toFixed(0)}]`);
        });
        
    }

    // Função auxiliar para desenhar o retângulo arredondado
    desenharBotao(graphics, indice, cor) {
        graphics.clear();
        graphics.fillStyle(cor, 1);
        graphics.fillRoundedRect(-this.tamanhos[indice][0] / 2, -this.tamanhos[indice][1] / 2, this.tamanhos[indice][0], this.tamanhos[indice][1], 30);
    }

    selecionarBotao(indice) {
        // Reset de escala para todos os botões que ainda estão ativos
        this.botoesObjetos.forEach((obj) => {
            if (obj.graphics.input.enabled) {
                obj.container.setScale(1.0);
            }
        });

        this.idSelecionado = indice;
        // Efeito de aumento no selecionado (O seu novo "feedback" visual)
        this.botoesObjetos[indice].container.setScale(1.2);
    }

    verificarConexao(indiceBolinha) {
        if (this.idSelecionado === null) return;

        let btnAtivo = this.botoesObjetos[this.idSelecionado];
        let bolinhaAtiva = this.bolinhasMapa[indiceBolinha];

        if (this.idSelecionado === indiceBolinha) {
            // --- ACERTO ---
            this.sound.play("somCorreto");

            // Redesenha o botão como VERDE
            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x28a745);
            btnAtivo.container.setScale(1.0); // Volta ao tamanho normal
            btnAtivo.graphics.disableInteractive();
            bolinhaAtiva.setTint(0x00ff00).disableInteractive();

            this.acertosAtuais++;
            this.idSelecionado = null;
            if (this.acertosAtuais === this.opcoesTexto.length) this.finalizar();
        } else {
            // --- ERRO ---
            this.sound.play("somErro");

            // Redesenha o botão como VERMELHO temporariamente
            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0xff0000);
            bolinhaAtiva.setTint(0xff0000);

            this.input.enabled = false;
            this.time.delayedCall(1000, () => {
                // Volta para a cor AZUL original
                this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x283b94);
                btnAtivo.container.setScale(1.0);
                bolinhaAtiva.clearTint();
                this.idSelecionado = null;
                this.input.enabled = true;
            });
        }
    }

    finalizar() {
        this.imgVitoria.setVisible(true);
        this.time.delayedCall(2000, () => this.scene.start(this.proximaFase));
    }
}