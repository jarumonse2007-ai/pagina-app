// BUSCADOR DE TEMAS

const buscador = document.getElementById("buscadorTemas");
const listaTemas = document.getElementById("listaTemas");

if (buscador && listaTemas) {

    buscador.addEventListener("input", function() {

        const texto = buscador.value.toLowerCase();
        const tarjetas = listaTemas.children;

        for (let i = 0; i < tarjetas.length; i++) {

            const contenido = tarjetas[i].textContent.toLowerCase();

            tarjetas[i].style.display =
                contenido.includes(texto) ? "" : "none";
        }
    });
}


// MODO OSCURO

const botonTema = document.getElementById("botonTema");

if (botonTema) {

    const temaGuardado = localStorage.getItem("modoOscuro");

    if (temaGuardado === "activado") {
        document.body.classList.add("dark-mode");
        botonTema.textContent = "☀️ Modo claro";
    }

    botonTema.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            botonTema.textContent = "☀️ Modo claro";
            localStorage.setItem("modoOscuro", "activado");
        } else {
            botonTema.textContent = "🌙 Modo oscuro";
            localStorage.setItem("modoOscuro", "desactivado");
        }
    });
}


// BARRA DE PROGRESO

window.addEventListener("scroll", function() {

    const alturaTotal =
        document.documentElement.scrollHeight - window.innerHeight;

    const barra = document.getElementById("barraProgreso");

    if (barra && alturaTotal > 0) {
        const avance = (window.scrollY / alturaTotal) * 100;
        barra.style.width = avance + "%";
    }
});


// BOTÓN VOLVER ARRIBA

const botonArriba = document.getElementById("volverArriba");

if (botonArriba) {

    window.addEventListener("scroll", function() {

        botonArriba.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    botonArriba.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// CAMBIAR TAMAÑO DE LETRA

function cambiarLetra(tamano) {

    document.body.classList.remove(
        "letra-pequena",
        "letra-normal",
        "letra-grande"
    );

    document.body.classList.add("letra-" + tamano);

    localStorage.setItem("tamanoLetra", tamano);
}


// RECUPERAR TAMAÑO GUARDADO

const letraGuardada = localStorage.getItem("tamanoLetra");

if (letraGuardada) {
    cambiarLetra(letraGuardada);
}


// PANEL DE PROGRESO DE APRENDIZAJE

let temasVisitados = JSON.parse(
    localStorage.getItem("temasVisitados")
) || [];


// DETECTAR TEMA VISITADO

const paginaActual = window.location.pathname;

const coincidencia = paginaActual.match(/tema([1-7])\.html$/);

if (coincidencia) {

    const numeroTema = coincidencia[1];

    if (!temasVisitados.includes(numeroTema)) {

        temasVisitados.push(numeroTema);

        localStorage.setItem(
            "temasVisitados",
            JSON.stringify(temasVisitados)
        );
    }
}


// MOSTRAR PROGRESO EN INICIO

const listaProgreso = document.getElementById("listaProgreso");

if (listaProgreso) {

    const nombresTemas = [
        "Control de versiones",
        "Persistencia y acceso a datos",
        "Gestión de sensores",
        "Recursos multimedia",
        "Servicios y notificaciones",
        "Librerías y toolkits",
        "Depuración y seguridad"
    ];

    listaProgreso.innerHTML = "";

    for (let i = 0; i < nombresTemas.length; i++) {

        const numero = String(i + 1);

        const visitado = temasVisitados.includes(numero);

        const tarjeta = document.createElement("div");

        tarjeta.className = visitado
            ? "progress-topic completed"
            : "progress-topic";

        tarjeta.textContent =
            (visitado ? "✓ " : "○ ") + nombresTemas[i];

        listaProgreso.appendChild(tarjeta);
    }

    const cantidad = temasVisitados.length;
    const porcentaje = Math.round((cantidad / 7) * 100);

    document.getElementById("porcentajeProgreso").textContent =
        porcentaje + "%";

    document.getElementById("progresoGeneral").style.width =
        porcentaje + "%";

    document.getElementById("temasCompletados").textContent =
        cantidad + " de 7 temas visitados";
}