/**
 * @fileoverview Cena do menu de matérias página 2 do jogo educacional.
 * Exibe botões para seleção das últimas três matérias: Agricultura, Indústria e Meio Ambiente.
 */

/**
 * @class MenuMaterias2
 * @extends Phaser.Scene
 * @description Cena do menu de matérias página 2, exibindo opções para Agricultura, Indústria e Meio Ambiente.
 */
class MenuMaterias2 extends Phaser.Scene {
    /**
     * @constructor
     * @description Inicializa a cena MenuMaterias2 com a chave da cena.
     */
    constructor () {
        super("MenuMaterias2");
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões e outros assets necessários para o menu da segunda página.
     */
    preload(){
        // Carrega imagens dos botões das matérias da segunda página
        this.load.image('bot-agrario', 'assets/botoes/bt-agrario.png');
        this.load.image('bot-industrial', 'assets/botoes/bt-industrial.png');
        this.load.image('bot-meio-ambiente', 'assets/botoes/bt-meio-ambiente.png');
        
        // Carrega botões de navegação
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png');
    }

    /**
     * @method create
     * @description Cria os elementos do menu da segunda página, incluindo botões interativos, textos e lógica de navegação.
     */
    create(){
        // Obtém as dimensões da tela do jogo para posicionamento responsivo
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        // Define o estilo do texto usado nos títulos e labels (igual ao da página 1)
        this.styleText = {
            fontFamily: 'Montserrat', 
            fontSize: '66px',
            fontStyle: 'bold',
            color: '#283b94', // Cor azul escura
            stroke: '#000000', // Contorno preto
            strokeThickness: 2,
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 }
        };

        // Adiciona o título "MATÉRIAS" no topo da tela, centralizado
        this.add.text(largura/2, altura/10, "MATÉRIAS", this.styleText).setOrigin(0.5);

        // Cria os botões das matérias posicionados horizontalmente
        // Botão Agricultura (posição esquerda)
        this.bt1 = this.add.image(largura/6, altura/2.2, 'bot-agrario').setScale(1.1).setInteractive();
        // Botão Indústria (posição central)
        this.bt2 = this.add.image(3*largura/6, altura/2.2, 'bot-industrial').setScale(1.1).setInteractive();
        // Botão Meio Ambiente (posição direita)
        this.bt3 = this.add.image(5*largura/6, altura/2.2, 'bot-meio-ambiente').setScale(1.1).setInteractive();

        // Botão voltar posicionado no canto superior esquerdo
        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();

        // Adiciona os textos descritivos abaixo de cada botão
        this.add.text(largura/6, 1.5*altura/2.2, 'AGRICULTURA', this.styleText).setOrigin(0.5);
        this.add.text(3*largura/6, 1.5*altura/2.2, 'INDÚSTRIA', this.styleText).setOrigin(0.5);
        this.add.text(5*largura/6, 1.5*altura/2.2, 'MEIO\nAMBIENTE', this.styleText).setOrigin(0.5);

        // Define os eventos de clique para os botões das matérias
        // Ao clicar em Agricultura, navega para o menu específico dessa matéria
        this.bt1.on('pointerdown', ()=>{
            this.scene.start('menuAgricultura');
        });

        // Ao clicar em Indústria, navega para o menu específico dessa matéria
        this.bt2.on('pointerdown', ()=>{
            this.scene.start('menuIndustria');
        });

        // Ao clicar em Meio Ambiente, navega para o menu específico dessa matéria
        this.bt3.on('pointerdown', ()=>{
            this.scene.start('menuMeioAmbiente');
        });

        // Evento do botão voltar: retorna à cena de boas-vindas
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene');
        });

        // Botão anterior (voltar para página 1) - usa imagem do botão voltar
        // Nota: btNext está comentado pois esta é a última página
        this.btAnt = this.add.image(1*largura/10, 9*altura/10, 'btvoltar').setScale(0.4).setInteractive();

        // Adiciona o indicador visual da página atual (bolinha invertida para indicar página 2)
        this.add.image(largura/2, 9*altura/10, 'bolinha-indicadora').setFlip(true, false);

        // Evento do botão anterior: volta para a primeira página do menu de matérias
        this.btAnt.on('pointerdown', () => {
            this.scene.start("MenuMaterias1");
        });

    }

    /**
     * @method update
     * @description Método de atualização da cena, chamado a cada frame. Atualmente vazio pois o menu é estático.
     */
    update(){
        // Método vazio - não há animações ou lógica de atualização contínua nesta cena
    }
}