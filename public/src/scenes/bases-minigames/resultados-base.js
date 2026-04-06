class BaseResultados extends Phaser.Scene {

    constructor(chaveCena){
        super(chaveCena);
    }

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

    preload(){
        this.load.image("estrela", "assets/estrelas/estrela.png");
        this.load.image("estrela-vazia", "assets/estrelas/estrela-vazia.png");
        this.load.image('btNext', 'assets/botoes/bt-next.png'); 
    }

    create() {
        const L = this.scale.width;
        const A = this.scale.height;

        const estiloTexto = {
            fontFamily: 'Montserrat',
            fontSize: '80px',
            fontStyle: 'bold',
            color: '#283b94',
            align: 'center'
        };

        this.add.text(L / 2, A * 0.2, `PARABÉNS! VOCÊ CONCLUIU:\n${this.chaveFaseInicial}`, estiloTexto)
            .setOrigin(0.5);

        this.criarEstrelas(L / 2, A / 2);

        this.add.image(L / 2, A * 0.8, 'btNext')
            .setInteractive()
            .setScale(0.8)
            .on('pointerdown', () => {
                // Ao clicar, o jogo carrega a cena do menu da matéria respectiva
                this.scene.start(this.proximaFase);
            });
    }

    criarEstrelas(xCentral, yCentral) {
        const espacamento = 300; 
        const posicoesFinaisX = [xCentral - espacamento, xCentral, xCentral + espacamento];
        const posicaoFinalY = yCentral;
        const screenWidth = this.scale.width;
        const screenHeight = this.scale.height;

        // --- CRIAR OBJETOS NAS POSIÇÕES INICIAIS ---
        let texture1 = (0 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size1 = (texture1 === "estrela-vazia") ? 235 : 200;
        let estrela1 = this.add.image(-100, -100, texture1)
            .setDisplaySize(size1, size1)
            .setAlpha(0); 

        let texture2 = (1 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size2 = (texture2 === "estrela-vazia") ? 235 : 200;
        let estrela2 = this.add.image(posicoesFinaisX[1], screenHeight + 100, texture2)
            .setDisplaySize(size2, size2)
            .setAlpha(0); 

        let texture3 = (2 < this.estrelasAcumuladas) ? "estrela" : "estrela-vazia";
        let size3 = (texture3 === "estrela-vazia") ? 235 : 200;
        let estrela3 = this.add.image(screenWidth + 100, -100, texture3)
            .setDisplaySize(size3, size3)
            .setAlpha(0); 

        // --- ANIMAÇÕES ---
        this.tweens.add({
            targets: estrela1,
            x: { value: posicoesFinaisX[0], ease: 'Linear' },     
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' },    
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,
            delay: 0 
        });

        this.tweens.add({
            targets: estrela2,
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' }, 
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,                                     
            delay: 0 
        });

        this.tweens.add({
            targets: estrela3,
            x: { value: posicoesFinaisX[2], ease: 'Linear' },     
            y: { value: posicaoFinalY, ease: 'Quad.easeOut' },    
            alpha: { value: 1, ease: 'Linear' },
            duration: 3000,                                         
            delay: 0 
        });

        // --- CRONÔMETRO DE POSIÇÕES ---
        let contadorSegundos = 0;

        this.time.addEvent({
            delay: 1000, 
            repeat: 2,   
            callback: () => {
                contadorSegundos++;
                console.log(`--- Tempo de Animação: ${contadorSegundos} segundo(s) ---`);
                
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