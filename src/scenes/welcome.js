window.sceneWelcome = () => {
    const root = document.createElement("div");
    root.className = "screen";

    const menu = document.createElement("div");
    menu.className = "menu";

    const jogar = document.createElement("button");
    jogar.className = "pill play";
    jogar.textContent = "JOGAR";
    jogar.onclick = () => window.go("fases");

    const res = document.createElement("button");
    res.className = "pill big";
    res.textContent = "RESULTADOS";

    const conf = document.createElement("button");
    conf.className = "pill big";
    conf.textContent = "CONFIGURAÇÕES";

    menu.append(jogar, res, conf);
    root.append(menu);

    return root;
};