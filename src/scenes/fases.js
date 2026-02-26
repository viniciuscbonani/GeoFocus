window.sceneFases = () => {
    const root = document.createElement("div");
    root.className = "screen";

    const voltar = document.createElement("button");
    voltar.textContent = "← VOLTAR";
    voltar.style.position = "absolute";
    voltar.style.left = "20px";
    voltar.style.top = "20px";
    voltar.style.padding = "10px 20px";
    voltar.style.border = "0";
    voltar.style.borderRadius = "12px";
    voltar.style.cursor = "pointer";
    voltar.style.background = "#1f3a93";
    voltar.style.color = "#fff";
    voltar.onclick = () => window.go("welcome");

    const title = document.createElement("div");
    title.className = "title";
    title.textContent = "GEOGRAFIA";

    const grid = document.createElement("div");
    grid.className = "grid";

    function tile(n) {
        const b = document.createElement("button");
        b.className = "tile";
        b.textContent = n;

        b.onclick = () => {
            window.STATE.fase = n;

            if (n === 1) window.go("mapa");
            else if (n === 2) window.go("quiz");
            else window.go("mapa"); // mantém as outras igual
        };

        return b;
    }

    for (let i = 1; i <= 6; i++) {
        grid.appendChild(tile(i));
    }

    root.append(voltar, title, grid);
    return root;
};