/**
 * @fileoverview Cena do menu de matérias página 1 do jogo educacional.
 * Exibe botões para seleção das primeiras três matérias: Geopolítica, Espaço Urbano e Geofísica.
 */

/**
 * @class MenuMaterias1
 * @extends Phaser.Scene
 * @description Cena do menu de matérias página 1, exibindo opções para Geopolítica, Espaço Urbano e Geofísica.
 */
class MenuMaterias1 extends Phaser.Scene {
    /**
     * @constructor
     * @description Inicializa a cena MenuMaterias1 com a chave da cena.
     */
    constructor () {
        super("MenuMaterias1");
    }

    /**
     * @method preload
     * @description Carrega as imagens dos botões e outros assets necessários para o menu.
     */
    preload(){
        // Carrega imagens dos botões das matérias
        this.load.image('bot-geopolitica', 'assets/botoes/bt-geopolitica.png');
        this.load.image('bot-geofisica', 'assets/botoes/bt-geofisica.png');
        this.load.image('bot-espaco-urbano', 'assets/botoes/bt-espaco-urbano.png');
        
        // Carrega botões de navegação
        this.load.image('btvoltar', 'assets/botoes/btvoltar.png');
        this.load.image('btnext', 'assets/botoes/bt-next.png');
        
        // Carrega indicador visual da página atual
        this.load.image('bolinha-indicadora', 'assets/bolinha-indicadora-materia.png');
    }

    /**
     * @method create
     * @description Cria os elementos do menu, incluindo botões interativos, textos e lógica de navegação.
     */
    create(){
        // Obtém as dimensões da tela do jogo para posicionamento responsivo
        const largura = this.sys.game.config.width;
        const altura = this.sys.game.config.height;

        // Define o estilo do texto usado nos títulos e labels
        // fontSize: 66px - tamanho fixo para boa legibilidade em resolução HD (1280x720)
        // padding: 40px lateral e 30px vertical - espaço interno entre o texto e as bordas
        // stroke: preto com thickness 2 para melhor contraste e visibilidade
        this.styleText = {
            fontFamily: 'Montserrat', 
            fontSize: '66px', // Altura do texto em pixels
            fontStyle: 'bold',
            color: '#283b94', // Cor azul escura
            stroke: '#000000', // Contorno preto para destaque
            strokeThickness: 2, // Espessura do contorno em pixels
            fontWeight: '600',
            align: 'center',
            padding: { left: 40, right: 40, top: 30, bottom: 30 } // Espaçamento interno do texto
        };

        // Adiciona o título "MATÉRIAS" no topo da tela, centralizado
        // Posição X: largura/2 = centro horizontal da tela
        // Posição Y: altura/10 = topo da tela (10% da altura total)
        this.add.text(largura/2, altura/10, "MATÉRIAS", this.styleText).setOrigin(0.5);

        // Cria os botões das matérias posicionados horizontalmente
        // Divisão da largura em 3 colunas: largura/6, 3*largura/6 (centro), 5*largura/6
        // Posição Y (altura/2.2): aproximadamente no meio da tela
        // setScale(1.1): aumenta o tamanho do botão em 10% para melhor visibilidade
        // Botão Geopolítica (posição esquerda: 1/6 da largura)
        this.bt1 = this.add.image(largura/6, altura/2.2, 'bot-geopolitica').setScale(1.1).setInteractive();
        // Botão Espaço Urbano (posição central: 3/6 = 50% da largura)
        this.bt2 = this.add.image(3*largura/6, altura/2.2, 'bot-espaco-urbano').setScale(1.1).setInteractive();
        // Botão Geofísica (posição direita: 5/6 da largura)
        this.bt3 = this.add.image(5*largura/6, altura/2.2, 'bot-geofisica').setScale(1.1).setInteractive();

        // Botão voltar posicionado no canto superior esquerdo
        // Posição X: largura/10 = 10% da largura (canto esquerdo)
        // Posição Y: altura/10 = 10% da altura (topo)
        // setScale(0.3): reduz o botão para 30% do tamanho original para não ocupar muito espaço
        this.btVoltar = this.add.image(largura/10, altura/10, 'btvoltar').setScale(0.3).setInteractive();

        // Adiciona os textos descritivos abaixo de cada botão
        // Posição X: alinhada com os botões correspondentes (largura/6, 3*largura/6, 5*largura/6)
        // Posição Y: 1.5*altura/2.2 = deslocado 50% abaixo dos botões para criar espaço visual
        // setOrigin(0.5): centraliza o texto no ponto de inserção (tanto X quanto Y)
        this.add.text(largura/6, 1.5*altura/2.2, 'GEOPOLÍTICA', this.styleText).setOrigin(0.5);
        this.add.text(3*largura/6, 1.5*altura/2.2, 'ESPAÇO\nURBANO', this.styleText).setOrigin(0.5);
        this.add.text(5*largura/6, 1.5*altura/2.2, 'GEOFÍSICA', this.styleText).setOrigin(0.5);

        // Define os eventos de clique para os botões das matérias
        // Ao clicar em Geopolítica, navega para o menu específico dessa matéria
        this.bt1.on('pointerdown', ()=>{
            this.scene.start('menuGeopolitica');
        });

        // Ao clicar em Espaço Urbano, navega para o menu específico dessa matéria
        this.bt2.on('pointerdown', ()=>{
            this.scene.start('menuEspacoUrbano');
        });

        // Ao clicar em Geofísica, navega para o menu específico dessa matéria
        this.bt3.on('pointerdown', ()=>{
            this.scene.start('menuGeoFisica');
        });

        // Evento do botão voltar: retorna à cena de boas-vindas
        this.btVoltar.on('pointerdown', () => {
            this.scene.start('WelcomeScene');
        });

        // Botão próximo (avançar para página 2) - usa imagem do botão voltar invertido
        // Posição X: 9*largura/10 = 90% da largura (canto direito)
        // Posição Y: 9*altura/10 = 90% da altura (canto inferior)
        // setScale(0.4): reduz para 40% do tamanho original (ligeiramente maior que o botão voltar)
        // setFlip(true, false): inverte horizontalmente para apontar para a direita
        this.btNext = this.add.image(9*largura/10, 9*altura/10, 'btvoltar').setScale(0.4).setFlip(true, false).setInteractive();
        
        // Adiciona o indicador visual da página atual (bolinha no centro inferior)
        // Posição X: largura/2 = centro horizontal
        // Posição Y: 9*altura/10 = perto do rodapé (sem scale, usa tamanho padrão da imagem)
        this.add.image(largura/2, 9*altura/10, 'bolinha-indicadora');

        // Evento do botão próximo: avança para a segunda página do menu de matérias
        this.btNext.on('pointerdown', () => {
            this.scene.start("MenuMaterias2");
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