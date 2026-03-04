window.STATE = {
    codigo: "",
    fase: null
};

const larguraJogo = 1200;
const alturaJogo = 675;

let game = null;

window.inserirCodigo = (c) => {
    window.STATE.codigo = c;
    console.log("Código:", c);
};

window.startMapa = () => {
    const app = document.getElementById("app");
    const container = document.getElementById("game-container");

    app.style.display = "none";
    container.style.display = "block";

    if (!game) {
        const config = {
            type: Phaser.AUTO,
            width: larguraJogo,
            height: alturaJogo,
            parent: "game-container",
            scene: window.Mapa
        };

        game = new Phaser.Game(config);
    } else {
        if (!game.scene.isActive("Mapa")) {
            game.scene.start("Mapa");
        }
    }
};


window.startquiz = () => {
    const app = document.getElementById("app");
    const container = document.getElementById("game-container");

    app.style.display = "none";
    container.style.display = "block";

    if (!game) {
        const config = {
            type: Phaser.AUTO,
            width: larguraJogo,
            height: alturaJogo,
            parent: "game-container",
            scene: window.quiz,
            debug: true
        };

        game = new Phaser.Game(config);
    } else {
        if (!game.scene.isActive("quiz")) {
            game.scene.start("quiz");
        }
    }
};


window.stopMapa = () => {
    const app = document.getElementById("app");
    const container = document.getElementById("game-container");

    container.style.display = "none";
    app.style.display = "flex";
};

window.stopquiz = () => {
    const app = document.getElementById("app");
    const container = document.getElementById("game-container");

    container.style.display = "none";
    app.style.display = "flex";
};

window.go = (screen) => {
    const app = document.getElementById("app");
    app.innerHTML = "";

    if (screen === "welcome") {
        app.appendChild(window.sceneWelcome());
        return;
    }

    if (screen === "fases") {
        app.appendChild(window.sceneFases());
        return;
    }

    if (screen === "quiz") {
        window.startquiz();
        return;
    }

    if (screen === "mapa") {
        window.startMapa();
        return;
    }
};

window.addEventListener("DOMContentLoaded", () => {
    window.go("welcome");
});

//a
//b