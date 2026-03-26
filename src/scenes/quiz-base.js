// setando a classe Quiz Base para as outras cenas de quiz herdarem
/**
 * @class BaseQuiz
 * @extends Phaser.Scene
 * @description Classe base para cenas de quiz, gerenciando perguntas, respostas múltipla escolha, feedback e acessibilidade (lupa).
 */

// Variável global para controle da lupa no quiz
let lupaQuizAtiva = false;

class BaseQuiz extends Phaser.Scene {

    constructor(chaveCena, perguntaTexto, respostasTexto, respostaCorreta, tamanhos, proximaFase){
        super(chaveCena)

        this.perguntaTexto = perguntaTexto
        this.respostasTexto = respostasTexto
        this.respostaCorreta = respostaCorreta
        this.proximaFase = proximaFase
        this.tamanhos = tamanhos
    }

    // --- RECEBE OS DADOS DA CENA ANTERIOR ---
    init(data) {
        // Pega as estrelas acumuladas. Se for a 1ª pergunta da fase, começa com 0.
        this.estrelasAcumuladas = data.estrelasAcumuladas || 0;
        
        // Mantém o nome da PRIMEIRA cena para salvar o progresso sempre na mesma chave
        this.chaveFaseInicial = data.chaveFaseInicial || this.scene.key;
    }

    preload(){
        this.load.image("correto", "assets/correto-novo.png")
        this.load.image("incorreto", "assets/incorreto-novo.png")
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js')
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png')
        // (Opcional) Podemos remover o preload do btnext se ele não for mais usado nesta cena
        this.load.image('btnext', 'assets/botoes/bt-next.png')

        this.load.audio("somCorreto", "assets/audio/correto.wav")
        this.load.audio("somErro", "assets/audio/incorreto.wav")
        
        // LUPA
        this.load.image('lupa', 'assets/mapas/lupa.png')
    }

    create(){
        // Variáveis de controle desta pergunta específica
        this.errouNestaPergunta = false; 
        this.podeClicar = true; 

        this.somCorreto = this.sound.add("somCorreto")
        this.somErro = this.sound.add("somErro")

        const larguraDaTela = this.scale.width;
        const alturaDaTela = this.scale.height;

        this.Correto = this.add.image(larguraDaTela/2, alturaDaTela/2, "correto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setVisible(false);

        this.incorreto = this.add.image(larguraDaTela/2, alturaDaTela/2, "incorreto")
            .setDisplaySize(larguraDaTela, alturaDaTela)
            .setDepth(30)
            .setVisible(false);

        const quizTextStyle = {
            fontFamily: 'Montserrat', 
            fontSize: '60px',
            fontStyle: 'bold',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        }
        
        const quizTextStyle2 = {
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

        // Texto da Pergunta - Transformado em variável de classe e interativo para a lupa funcionar
        this.textoPergunta = this.add.text(960, 200, this.perguntaTexto, quizTextStyle2)
            .setOrigin(0.5)
            .setInteractive();

        this.lerTexto(this.perguntaTexto);
        this.textoPergunta.on('pointerdown', () => {
            this.lerTexto(this.perguntaTexto);
        });
            
        const pos = [
            [500,500],
            [1420,500],
            [500,800],
            [1420,800]
        ]
        
        let objetos = []
        this.textosRespostas = []; // Array para guardar os textos de resposta para podermos voltar a escala depois

        for(let i=0; i<4; i++){
            let bg = this.add.graphics()
            bg.fillStyle(0x283b94,1)
            bg.fillRoundedRect(
                pos[i][0] - this.tamanhos[i][0]/2,
                pos[i][1] - this.tamanhos[i][1]/2,
                this.tamanhos[i][0],
                this.tamanhos[i][1],
                30
            )
            
            bg.setInteractive(
                new Phaser.Geom.Rectangle(
                    pos[i][0] - this.tamanhos[i][0]/2,
                    pos[i][1] - this.tamanhos[i][1]/2,
                    this.tamanhos[i][0],
                    this.tamanhos[i][1]
                ),
                Phaser.Geom.Rectangle.Contains
            )
            
            let txt = this.add.text(
                pos[i][0],
                pos[i][1],
                this.respostasTexto[i],
                {
                    ...quizTextStyle,
                    wordWrap: { width: this.tamanhos[i][0] - 60 },
                    fixedWidth: this.tamanhos[i][0] - 60,
                    align: 'center'
                }
            ).setOrigin(0.5).setInteractive(); // Interativo para a Lupa

            objetos.push(bg)
            objetos.push(txt)
            this.textosRespostas.push(txt) // Adiciona na lista de textos
        
            bg.on('pointerdown', () => this.verificarResposta(i, objetos))
            txt.on('pointerdown', () => this.verificarResposta(i, objetos))
            
            // Aplica o efeito Lupa nas alternativas
            this.configurarZoomLupa(txt, 1.0);
        }
         
        this.btVoltar = this.add.image(180, 180, 'btvoltar')
             .setScale(0.3)
             .setInteractive()
             .setDepth(10)

        this.btVoltar.on('pointerdown', () => {
            if (!lupaQuizAtiva) {
                speechSynthesis.cancel(); // Para a voz se o jogador sair da tela
                this.scene.start('MenuMaterias1')
            }
        })

        // Aplica o efeito Lupa na Pergunta e no botão Voltar
        this.configurarZoomLupa(this.textoPergunta, 1.0);
        this.configurarZoomLupa(this.btVoltar, 0.3);

        // --- CONFIGURAÇÃO DA LUPA ---
        this.botaoLupa = this.add.image(1800, 140, 'lupa').setScale(0.4).setInteractive();

        this.botaoLupa.on('pointerdown', () => {
             lupaQuizAtiva = !lupaQuizAtiva; 
             
             if (lupaQuizAtiva) {
                 this.botaoLupa.setAlpha(0.5); // Lupa ativada (fica mais transparente)
             } else {
                 this.botaoLupa.setAlpha(1); // Lupa desativada
                 
                 // Lupa desligada = Volta tudo ao tamanho original
                 this.textoPergunta.setScale(1.0);
                 this.btVoltar.setScale(0.3);
                 
                 // Volta o tamanho de todos os textos das alternativas
                 this.textosRespostas.forEach(texto => {
                     texto.setScale(1.0);
                 });
             }
        });
    }

    // Função de leitura (AGORA COM VOLUME SINCRONIZADO)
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
        // Se this.sound.volume for undefined (ex: áudio não carregou direito), ele usa 1 (máximo)
        fala.volume = this.sound.volume !== undefined ? this.sound.volume : 1;

        speechSynthesis.speak(fala);
    }

    // Função para aplicar o zoom da lupa de forma modular
    configurarZoomLupa(objeto, escalaOriginal) {
        objeto.on('pointerover', () => {
            if (lupaQuizAtiva) {
                objeto.setScale(escalaOriginal * 1.2); 
            }
        });

        objeto.on('pointerout', () => {
            objeto.setScale(escalaOriginal); 
        });
    }

    verificarResposta(indice, objetos){
        // BLOQUEIO DA LUPA: Se a lupa estiver ligada, impede de responder
        if (lupaQuizAtiva) return; 

        if (!this.podeClicar) return; 

        if(indice === this.respostaCorreta){
            this.podeClicar = false; 

            this.somCorreto.play();
            this.Correto.setVisible(true); // Exibe a imagem de acerto

            // LÓGICA: +1 estrela se acertou direto, 0 se errou antes
            let ganhouNesta = this.errouNestaPergunta ? 0 : 1;
            
            // Soma o ganho atual ao que já tinha acumulado das cenas anteriores
            let novoTotal = this.estrelasAcumuladas + ganhouNesta;

            console.log("✅ ACERTOU! Ganhou nesta: " + ganhouNesta + " | Total acumulado: " + novoTotal);

            // SALVAMENTO: Atualiza o LocalStorage com o total acumulado até aqui
            localStorage.setItem(this.chaveFaseInicial, novoTotal);
            console.log("💾 Salvo no navegador: " + novoTotal + " estrelas para a chave: " + this.chaveFaseInicial);

            // NOVA LÓGICA: Espera 1,5 segundos e muda de cena automaticamente!
            this.time.delayedCall(1500, () => {
                this.scene.start(this.proximaFase, { 
                    estrelasAcumuladas: novoTotal, 
                    chaveFaseInicial: this.chaveFaseInicial 
                });
            });

        } else {
            this.podeClicar = false; 
            
            // Marcou erro: esta pergunta agora vale 0 estrelas para o acumulado
            this.errouNestaPergunta = true;
            console.log("❌ ERROU! Estrela desta pergunta perdida.");

            this.somErro.play();
            this.incorreto.setVisible(true); // Exibe a imagem de erro

            this.time.delayedCall(1500, () => {
                this.incorreto.setVisible(false); // Esconde a imagem de erro depois de 1.5s
                this.podeClicar = true; 
            }); 
        }
    }
}