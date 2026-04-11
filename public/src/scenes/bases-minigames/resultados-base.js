/**
 * @class BaseResultados
 * @extends Phaser.Scene
 * @description Classe base para cenas de resultados finais de fases, exibindo estrelas conquistadas e botão para próxima fase.
 */

class BaseResultados extends Phaser.Scene {

    /**
     * Construtor da classe BaseResultados.
     * @param {string} chaveCena - Chave única da cena no Phaser.
     */
    constructor(chaveCena){
        super(chaveCena);
    }

    /**
     * Método init: Recebe dados da cena anterior e configura a próxima fase baseada na matéria.
     * @param {object} data - Dados passados, incluindo estrelas acumuladas, chave da fase e matéria.
     */
    init(data) {
        // 1. Recebendo as estrelas (padrão é 0 se não for passado)
        if (data && data.estrelasAcumuladas !== undefined) {
            this.estrelasAcumuladas = data.estrelasAcumuladas;
        } else {
            this.estrelasAcumuladas = 0;
        }

        // 2. Recebendo o nome da fase para exibir no texto
        this.chaveFaseInicial = (data && data.chaveFaseInicial) ? data.chaveFaseInicial : "Fase Concluída";

        // 3. MAPEAMENTO DE MATÉRIAS PARA OS MENUS
        // Dicionário que mapeia nomes de matérias para as chaves dos menus correspondentes
        const menusDasMaterias = {
            "Geopolitica": "MenuGeopolitica"    ,
            "EspacoUrbano": "MenuEspacoUrbano",
            "Geofisica": "MenuGeoFisica",
            "Agricultura": "MenuAgricultura",
            "Industria": "MenuIndustria",
            "MeioAmbiente": "MenuMeioAmbiente"
        };

        // 4. LÓGICA DE DIRECIONAMENTO
        // Captura a matéria passada pela fase anterior
        let materiaJogada = (data && data.materia) ? data.materia : null;

        // Verifica se a matéria existe no nosso dicionário. Se sim, define a próxima cena.
        if (materiaJogada && menusDasMaterias[materiaJogada]) {
            this.proximaFase = menusDasMaterias[materiaJogada];
        }
        // Permite também passar o nome da cena direto, caso precise de uma exceção
        else if (data && data.cenaMenuMateria) {
            this.proximaFase = data.cenaMenuMateria;
        }
        // Fallback de segurança caso nada seja passado (evita que o jogo trave)
        else {
            this.proximaFase = "MenuGeopolitica";
        }
    }

    /**
     * Método preload: Carrega os assets necessários para a cena de resultados.
     */
    preload(){
        // Carrega imagens das estrelas (preenchidas e vazias)
        this.load.image("estrela", "assets/estrelas/estrela.png");
        this.load.image("estrela-vazia", "assets/estrelas/estrela-vazia.png");
        // Carrega botão de próximo
        this.load.image('btNext', 'assets/botoes/bt-next.png');
    }

    /**
     * Método create: Cria os elementos da cena, incluindo texto de parabéns, estrelas animadas e botão para próxima fase.
     */
    create() {
        // Obtém dimensões da tela
        const L = this.scale.width;
        const A = this.scale.height;

        // Define estilo do texto de parabéns
        const estiloTexto = {
            fontFamily: 'Montserrat',
            fontSize: '80px',
            fontStyle: 'bold',
            color: '#283b94',
            align: 'center'
        };

        // Adiciona texto de parabéns com o nome da fase
        this.add.text(L / 2, A * 0.2, `PARABÉNS! VOCÊ CONCLUIU:\n${this.chaveFaseInicial}`, estiloTexto)
            .setOrigin(0.5);

        // Cria e anima as estrelas no centro da tela
        this.criarEstrelas(L / 2, A / 2);

        // Adiciona botão "próximo" interativo que leva ao menu da matéria
        this.add.image(L / 2, A * 0.8, 'btNext')
            .setInteractive()
            .setScale(0.8)
            .on('pointerdown', () => {
                // Ao clicar, o jogo carrega a cena do menu da matéria respectiva
                this.scene.start(this.proximaFase);
            });
    }

    /**
     * Método criarEstrelas: Cria e anima as estrelas conquistadas, movendo-as de fora da tela para o centro.
     * @param {number} xCentral - Posição X central para as estrelas.
     * @param {number} yCentral - Posição Y central para as estrelas.
     */
    criarEstrelas(xCentral, yCentral) {
        // Define espaçamento entre as estrelas
        const espacamento = 300;
        // Calcula posições finais das estrelas (esquerda, centro, direita)
        const posicoesFinaisX = [xCentral - espacamento, xCentral, xCentral + espacamento];
        const posicaoFinalY = yCentral;
        // Obtém dimensões da tela para animações de entrada
        const screenWidth = this.scale.width;
        const screenHeight = this.scale.height;

        // --- CRIAR OBJETOS NAS POSIÇÕES INICIAIS ---
        // Estrela 1: entra da esquerda, invisível inicialmente
        let texture1 = (0 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size1 = (texture1 === "estrela-vazia") ? 235 : 200; // Tamanho maior para vazias
        let estrela1 = this.add.image(-100, -100, texture1)
            .setDisplaySize(size1, size1)
            .setAlpha(0); // Invisível

        // Estrela 2: entra de baixo, invisível inicialmente
        let texture2 = (1 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size2 = (texture2 === "estrela-vazia") ? 235 : 200;
        let estrela2 = this.add.image(posicoesFinaisX[1], screenHeight + 100, texture2)
            .setDisplaySize(size2, size2)
            .setAlpha(0); // Invisível

        // Estrela 3: entra da direita, invisível inicialmente
        let texture3 = (2 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size3 = (texture3 === "estrela-vazia") ? 235 : 200;
        let estrela3 = this.add.image(screenWidth + 100, -100, texture3)
            .setDisplaySize(size3, size3)
            .setAlpha(0); // Invisível

        // --- ANIMAÇÕES ---
        // Anima estrela 1: move da esquerda para posição final, com easing
        this.tweens.add({
            targets: estrela1,
            x: { value: posicoesFinaisX[0], ease: 'Linear' },     // Move X linearmente
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' },    // Move Y com aceleração
            alpha: { value: 1, ease: 'Linear' },                  // Aparece gradualmente
            duration: 3000,                                       // Duração de 3 segundos
            delay: 0                                              // Sem delay
        });

        // Anima estrela 2: move de baixo para posição final
        this.tweens.add({
            targets: estrela2,
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' }, // Só move Y
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,
            delay: 0
        });

        // Anima estrela 3: move da direita para posição final
        this.tweens.add({
            targets: estrela3,
            x: { value: posicoesFinaisX[2], ease: 'Linear' },     // Move X linearmente
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' },    // Move Y com aceleração
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,
            delay: 0
        });

        // --- CRONÔMETRO DE POSIÇÕES ---
        // Adiciona um cronômetro para logar posições das estrelas a cada segundo (útil para debug)
        let contadorSegundos = 0;

        this.time.addEvent({
            delay: 1000,  // A cada 1 segundo
            repeat: 2,    // Repete 2 vezes (total 3 logs: 1s, 2s, 3s)
            callback: () => {
                contadorSegundos++;
                console.log(`--- Tempo de Animação: ${contadorSegundos} segundo(s) ---`);

                // Loga posições arredondadas das estrelas
                let x1 = Math.round(estrela1.x);
                let y1 = Math.round(estrela1.y);

                let x2 = Math.round(estrela2.x);
                let y2 = Math.round(estrela2.y);

                let x3 = Math.round(estrela3.x);
                let y3 = Math.round(estrela3.y);

                console.log(`Estrela 1 (Esq): X = ${x1}, Y = ${y1}`);
                console.log(`Estrela 2 (Meio): X = ${x2}, Y = ${y2}`);
                console.log(`Estrela 3 (Dir):  X = ${x3}, Y = ${y3}\n\n`);
            }
        });
    }
}