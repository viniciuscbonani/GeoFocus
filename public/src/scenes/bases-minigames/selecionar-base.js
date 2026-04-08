/**
 * @class BaseSelecionar
 * @extends Phaser.Scene
 */

let lupaSelecionarAtiva = false; 

class BaseSelecionar extends Phaser.Scene {
    constructor(chaveCena, perguntaTexto, opcoesTexto, chaveMapa, caminhoArquivo, tamanhos, pontosPos, proximaFase) {
        super(chaveCena);
        this.perguntaTexto = perguntaTexto;
        this.opcoesTexto = opcoesTexto;
        this.chaveMapa = chaveMapa;
        this.caminhoArquivo = caminhoArquivo;
        this.tamanhos = tamanhos;
        this.pontosPos = pontosPos; 
        this.proximaFase = proximaFase;
    }

    // --- AGORA RECEBE OS DADOS DA CENA ANTERIOR ---
    init(data) {
        this.idSelecionado = null;
        this.acertosAtuais = 0;
        this.errouNestaFase = false; // Controla se perdeu a estrela da fase de arrastar
        
        // Garante que a lupa comece desativada
        lupaSelecionarAtiva = false;

        this.estrelasAcumuladas = (data && data.estrelasAcumuladas !== undefined) ? data.estrelasAcumuladas : 0;
        this.chaveFaseInicial = (data && data.chaveFaseInicial) ? data.chaveFaseInicial : "QuizGeoFisica1";
    }

    preload() {
        this.load.image(this.chaveMapa, this.caminhoArquivo);
        this.load.image("corretoFinal", "assets/correto-novo.png");
        this.load.image("pontoBranco", "assets/bolinha.png");
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');

        this.load.audio("somCorreto", "assets/audio/correto.wav");
        this.load.audio("somErro", "assets/audio/incorreto.wav");
        this.load.image('lupa', 'assets/mapas/lupa.png'); 
    }

    create() {
        // Variável de controle de cliques (segurança extra)
        this.podeClicar = true;

        const largura = this.scale.width;
        const altura = this.scale.height;

        this.mapaContainer = this.add.container(largura * 0.35, altura * 0.55);

        this.mapaImg = this.add.image(0, 0, this.chaveMapa).setScale(0.9).setInteractive();
        this.mapaContainer.add(this.mapaImg);

        // Feedback restaurado para o tamanho original e adicionado setInteractive() para bloquear cliques atrás
        this.imgVitoria = this.add.image(largura / 2, altura / 2, "corretoFinal")
            .setDisplaySize(largura, altura).setDepth(100).setInteractive().setVisible(false);

        const stylePergunta = {
            fontFamily: 'Montserrat', fontSize: '66px', fontStyle: 'bold',
            color: '#283b94', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        const styleBotao = {
            fontFamily: 'Montserrat', fontSize: '40px', fontStyle: 'bold',
            color: '#ffffff', stroke: '#000000', strokeThickness: 2,
            fontWeight: '600', align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        this.textoPergunta = this.add.text(largura / 2, 100, this.perguntaTexto, stylePergunta)
            .setOrigin(0.5).setInteractive();

        this.lerTexto(this.perguntaTexto);
        this.textoPergunta.on('pointerdown', () => {
            if (!this.podeClicar) return; // Evita clicar se a tela de vitória estiver ativa
            this.lerTexto(this.perguntaTexto);
        });

        const posBotoes = [[1420, 300], [1420, 450], [1420, 600], [1420, 750], [1420, 900]];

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
            
            const hitArea = new Phaser.Geom.Rectangle(-this.tamanhos[i][0] / 2, -this.tamanhos[i][1] / 2, this.tamanhos[i][0], this.tamanhos[i][1]);
            btnContainer.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

            this.botoesObjetos.push({ container: btnContainer, graphics: bg });

            let bolinha = this.add.image(this.pontosPos[i][0], this.pontosPos[i][1], "pontoBranco")
                .setInteractive({ useHandCursor: true }).setScale(1);

            this.mapaContainer.add(bolinha); 
            this.bolinhasMapa.push(bolinha);

            btnContainer.on('pointerdown', () => this.selecionarBotao(i));
            bolinha.on('pointerdown', () => this.verificarConexao(i));

            this.configurarZoomLupa(btnContainer, () => (this.idSelecionado === i ? 1.2 : 1.0));
            this.configurarZoomLupa(bolinha, 1.0, 1.5); 
        }

        this.btVoltar = this.add.image(180, 180, 'btvoltar').setScale(0.3).setInteractive();
        this.btVoltar.on('pointerdown', () => {
            if (!this.podeClicar) return; // Trava o botão de voltar no fim do jogo
            lupaSelecionarAtiva = false; // Desliga a lupa ao sair
            speechSynthesis.cancel(); 
            this.scene.start('MenuMaterias1');
        });

        this.configurarZoomLupa(this.textoPergunta, 1.0);
        this.configurarZoomLupa(this.btVoltar, 0.3);
        this.configurarZoomLupa(this.mapaImg, 0.9, 1.1); 

        this.botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        this.botaoLupa.on('pointerdown', () => {
            if (!this.podeClicar) return; // Trava a lupa no fim do jogo
            lupaSelecionarAtiva = !lupaSelecionarAtiva; 
            
            if (lupaSelecionarAtiva) {
                this.botaoLupa.setAlpha(0.5); 
            } else {
                this.botaoLupa.setAlpha(1); 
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

    lerTexto(texto){
        speechSynthesis.cancel();
        texto = texto.replace(/\n/g, " ").replace(/\s+/g, " ");
        let fala = new SpeechSynthesisUtterance(texto);
        fala.lang = "pt-BR";
        fala.rate = 1.3;
        fala.pitch = 1;
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1;
        speechSynthesis.speak(fala);
    }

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
        if (!this.podeClicar) return; // Trava interações

        this.botoesObjetos.forEach((obj) => {
            if (obj.container.input && obj.container.input.enabled) {
                obj.container.setScale(1.0);
            }
        });

        this.idSelecionado = indice;
        this.botoesObjetos[indice].container.setScale(1.2);
    }

    verificarConexao(indiceBolinha) {
        if (!this.podeClicar) return; // Trava interações

        if (this.idSelecionado === null) return;

        let btnAtivo = this.botoesObjetos[this.idSelecionado];
        let bolinhaAtiva = this.bolinhasMapa[indiceBolinha];

        if (this.idSelecionado === indiceBolinha) {
            this.sound.play("somCorreto");

            this.desenharBotao(btnAtivo.graphics, this.idSelecionado, 0x28a745);
            btnAtivo.container.setScale(1.0); 
            btnAtivo.container.disableInteractive(); 
            bolinhaAtiva.setTint(0x00ff00).disableInteractive();

            this.acertosAtuais++;
            this.idSelecionado = null;
            if (this.acertosAtuais === this.opcoesTexto.length) this.finalizar();
        } else {
            this.sound.play("somErro");

            // --- REGISTRA O ERRO PARA PERDER A ESTRELA DESTA FASE ---
            this.errouNestaFase = true;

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
        this.podeClicar = false; // Desativa qualquer clique do usuário no final
        speechSynthesis.cancel(); 
        
        let ganhouNesta = this.errouNestaFase ? 0 : 1;
        let novoTotal = this.estrelasAcumuladas + ganhouNesta;

        localStorage.setItem(this.chaveFaseInicial, novoTotal);

        this.imgVitoria.setVisible(true);

        // --- PASSA OS DADOS PARA A TELA DE RESULTADOS ---
        this.time.delayedCall(2000, () => {
            lupaSelecionarAtiva = false; // Desliga a lupa antes de ir para a próxima fase
            this.scene.start(this.proximaFase, {
                estrelasAcumuladas: novoTotal,
                chaveFaseInicial: this.chaveFaseInicial
            });
        });
    }
}