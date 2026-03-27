/**
 * @class BaseSelecionar
 * @extends Phaser.Scene
 */

// Nome exclusivo para não conflitar com quiz-base ou mapa-base
let lupaSelecionarAtiva = false; 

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
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto;
        this.opcoesTexto = opcoesTexto;
        this.chaveMapa = chaveMapa;
        this.caminhoArquivo = caminhoArquivo;
        this.tamanhos = tamanhos;
        this.pontosPos = pontosPos; // Coordenadas geográficas das bolinhas
        this.proximaFase = proximaFase;
    }

    // A mágica acontece aqui: reseta os status sempre que a fase recomeça!
    init() {
        this.idSelecionado = null;
        this.acertosAtuais = 0;
        lupaSelecionarAtiva = false;
    }

    preload() {
        this.load.image(this.chaveMapa, this.caminhoArquivo);
        this.load.image("corretoFinal", "assets/correto-novo.png");
        this.load.image("pontoBranco", "assets/bolinha.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.audio("somCorreto", "assets/audio/correto.wav");
        this.load.audio("somErro", "assets/audio/incorreto.wav");
        // LUPA
        this.load.image('lupa', 'assets/mapas/lupa.png'); 
    }

    create() {
        const largura = this.scale.width;
        const altura = this.scale.height;

        // Criam o container na posição onde o mapa deve ficar
        this.mapaContainer = this.add.container(largura * 0.35, altura * 0.55);

        // Adiciona a imagem do mapa NO CONTAINER e guarda na variável para a Lupa
        this.mapaImg = this.add.image(0, 0, this.chaveMapa).setScale(0.9).setInteractive();
        this.mapaContainer.add(this.mapaImg);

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

        // Texto da Pergunta (Salvo em variável e interativo para a Lupa e pro Narrador)
        this.textoPergunta = this.add.text(largura / 2, 100, this.perguntaTexto, stylePergunta)
            .setOrigin(0.5)
            .setInteractive();

        // --- NARRADOR: Lê o texto ao abrir a cena e ao clicar ---
        this.lerTexto(this.perguntaTexto);
        this.textoPergunta.on('pointerdown', () => {
            this.lerTexto(this.perguntaTexto);
        });

        // Posições dos botões (Lado direito)
        const posBotoes = [[1420, 300], [1420, 450], [1420, 600], [1420, 750], [1420, 900]];

        // Inicialização dos arrays
        this.botoesObjetos = [];
        this.bolinhasMapa = [];

        for (let i = 0; i < this.opcoesTexto.length; i++) {
            let btnContainer = this.add.container(posBotoes[i][0], posBotoes[i][1]);

            let bg = this.add.graphics();
            this.desenharBotao(bg, i, 0x283b94);

            let txt = this.add.text(0, 0, this.opcoesTexto[i], {
                ...styleBotao,
                wordWrap: { width: this.tamanhos[i][0] - 40 }
            }).setOrigin(0.5);

            btnContainer.add([bg, txt]);
            
            // Centralizamos a interatividade APENAS no Container!
            const hitArea = new Phaser.Geom.Rectangle(-this.tamanhos[i][0] / 2, -this.tamanhos[i][1] / 2, this.tamanhos[i][0], this.tamanhos[i][1]);
            btnContainer.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

            // Guardamos as referências necessárias
            this.botoesObjetos.push({ container: btnContainer, graphics: bg });

            // CRIAÇÃO DA BOLINHA NO MAPA
            let bolinha = this.add.image(this.pontosPos[i][0], this.pontosPos[i][1], "pontoBranco")
                .setInteractive({ useHandCursor: true })
                .setScale(1);

            this.mapaContainer.add(bolinha); // ADICIONA NO CONTAINER
            this.bolinhasMapa.push(bolinha);

            // LÓGICA DE INTERAÇÃO (Apontando pro Container agora)
            btnContainer.on('pointerdown', () => this.selecionarBotao(i));
            bolinha.on('pointerdown', () => this.verificarConexao(i));

            // APLICA O EFEITO DA LUPA NO CONTAINER E NA BOLINHA
            this.configurarZoomLupa(btnContainer, () => (this.idSelecionado === i ? 1.2 : 1.0));
            this.configurarZoomLupa(bolinha, 1.0, 1.5); 
        }

        // Botão Voltar
        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            if (!lupaSelecionarAtiva) {
                speechSynthesis.cancel(); // Para a voz se o jogador sair da tela
                this.scene.start('MenuMaterias1');
            }
        });

        // Aplica a lupa no título, botão voltar e no mapa inteiro
        this.configurarZoomLupa(this.textoPergunta, 1.0);
        this.configurarZoomLupa(this.btVoltar, 0.3);
        this.configurarZoomLupa(this.mapaImg, 0.9, 1.1); 

        // --- BOTÃO DA LUPA ---
        this.botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        this.botaoLupa.on('pointerdown', () => {
            lupaSelecionarAtiva = !lupaSelecionarAtiva; 
            
            if (lupaSelecionarAtiva) {
                this.botaoLupa.setAlpha(0.5); 
            } else {
                this.botaoLupa.setAlpha(1); 
                
                // Retorna tudo ao tamanho original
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

        this.input.on('pointerdown', (pointer) => {
            let relX = pointer.x - this.mapaContainer.x;
            let relY = pointer.y - this.mapaContainer.y;
            console.log(`Ponto clicado: [${relX.toFixed(0)}, ${relY.toFixed(0)}]`);
        });
    }

    // --- FUNÇÃO DO NARRADOR ---
    lerTexto(texto){
        speechSynthesis.cancel();

        // Remove quebra de linhas \n
        texto = texto
            .replace(/\n/g, " ")
            .replace(/\s+/g, " ");

        let fala = new SpeechSynthesisUtterance(texto);
        
        fala.lang = "pt-BR";
        fala.rate = 1.3;
        fala.pitch = 1;

        // Pega o volume global do Phaser e aplica na voz do navegador!
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1;

        speechSynthesis.speak(fala);
    }

    // --- FUNÇÃO DE ZOOM DA LUPA ---
    configurarZoomLupa(objeto, escalaBase, multiplicadorZoom = 1.2) {
        objeto.on('pointerover', () => {
            if (lupaSelecionarAtiva) {
                let base = typeof escalaBase === 'function' ? escalaBase() : escalaBase;
                objeto.setScale(base * multiplicadorZoom); 
            }
        });

        objeto.on('pointerout', () => {
            let base = typeof escalaBase === 'function' ? escalaBase() : escalaBase;
            objeto.setScale(base); 
        });
    }

    desenharBotao(graphics, indice, cor) {
        graphics.clear();
        graphics.fillStyle(cor, 1);
        graphics.fillRoundedRect(-this.tamanhos[indice][0] / 2, -this.tamanhos[indice][1] / 2, this.tamanhos[indice][0], this.tamanhos[indice][1], 30);
    }

    selecionarBotao(indice) {
        // BLOQUEIO
        if (lupaSelecionarAtiva) return;

        this.botoesObjetos.forEach((obj) => {
            if (obj.container.input && obj.container.input.enabled) {
                obj.container.setScale(1.0);
            }
        });

        this.idSelecionado = indice;
        this.botoesObjetos[indice].container.setScale(1.2);
    }

    verificarConexao(indiceBolinha) {
        // BLOQUEIO
        if (lupaSelecionarAtiva) return;

        if (this.idSelecionado === null) return;

        let btnAtivo = this.botoesObjetos[this.idSelecionado];
        let bolinhaAtiva = this.bolinhasMapa[indiceBolinha];

        if (this.idSelecionado === indiceBolinha) {
            this.sound.play("somCorreto");

            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x28a745);
            btnAtivo.container.setScale(1.0); 
            btnAtivo.container.disableInteractive(); // Desliga o botão inteiro quando acerta
            bolinhaAtiva.setTint(0x00ff00).disableInteractive();

            this.acertosAtuais++;
            this.idSelecionado = null;
            if (this.acertosAtuais === this.opcoesTexto.length) this.finalizar();
        } else {
            this.sound.play("somErro");

            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0xff0000);
            bolinhaAtiva.setTint(0xff0000);

            this.input.enabled = false;
            this.time.delayedCall(1000, () => {
                this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x283b94);
                btnAtivo.container.setScale(1.0);
                bolinhaAtiva.clearTint();
                this.idSelecionado = null;
                this.input.enabled = true;
            });
        }
    }

    finalizar() {
        speechSynthesis.cancel(); // Parar o áudio caso o jogador vença rápido demais
        this.imgVitoria.setVisible(true);
        this.time.delayedCall(2000, () => this.scene.start(this.proximaFase));
    }
}