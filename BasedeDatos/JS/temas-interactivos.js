const STORAGE_KEY = "bd_materiales_completados";

const inputBuscar = document.getElementById("buscar-tema");
const selectModulo = document.getElementById("filtro-modulo");
const bloquesModulo = document.querySelectorAll(".bloque-modulo");
const itemsMaterial = document.querySelectorAll(".item-material");
const checkboxes = document.querySelectorAll(".check-completado");
const botonesPreview = document.querySelectorAll(".btn-vista-previa");
const panelPreview = document.getElementById("panel-vista-previa");
const resumenProgreso = document.getElementById("resumen-progreso");
const sinCoincidencias = document.getElementById("sin-coincidencias");

const formQuizTemas = document.getElementById("form-quiz-temas");
const btnLimpiarQuiz = document.getElementById("btn-limpiar-quiz");
const resultadoQuizTemas = document.getElementById("resultado-quiz-temas");

let completados = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function actualizarProgreso() {
    const total = itemsMaterial.length;
    const hechos = completados.length;
    resumenProgreso.textContent = `Progreso: ${hechos} de ${total} materiales completados`;

    itemsMaterial.forEach((item) => {
        const id = item.dataset.id;
        const marcado = completados.includes(id);
        item.classList.toggle("completado", marcado);
        const check = item.querySelector(".check-completado");
        if (check) check.checked = marcado;
    });
}

function filtrarTemas() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const moduloSeleccionado = selectModulo.value;
    let totalVisibles = 0;

    bloquesModulo.forEach((bloque) => {
        const coincideModulo = moduloSeleccionado === "todos" || bloque.dataset.modulo === moduloSeleccionado;
        const articulos = bloque.querySelectorAll(".item-material");
        let visiblesEnBloque = 0;

        articulos.forEach((art) => {
            const titulo = art.dataset.titulo.toLowerCase();
            const resumen = art.dataset.resumen.toLowerCase();
            const coincideTexto = titulo.includes(texto) || resumen.includes(texto);
            const mostrar = coincideModulo && coincideTexto;

            art.hidden = !mostrar;
            if (mostrar) {
                visiblesEnBloque++;
                totalVisibles++;
            }
        });

        bloque.hidden = !coincideModulo || visiblesEnBloque === 0;
    });

    sinCoincidencias.hidden = totalVisibles > 0;
}

checkboxes.forEach((chk) => {
    chk.addEventListener("change", () => {
        const id = chk.dataset.id;
        if (chk.checked && !completados.includes(id)) {
            completados.push(id);
        } else if (!chk.checked) {
            completados = completados.filter((itemId) => itemId !== id);
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completados));
        actualizarProgreso();
    });
});

botonesPreview.forEach((btn) => {
    btn.addEventListener("click", () => {
        const articulo = btn.closest(".item-material");
        const { titulo, resumen, url } = articulo.dataset;

        panelPreview.innerHTML = `
            <h3>${titulo}</h3>
            <p>${resumen}</p>
            <a href="${url}" class="panel-vista-previa__enlace">Abrir material →</a>
        `;
    });
});

if (formQuizTemas && resultadoQuizTemas) {
    formQuizTemas.addEventListener("submit", (e) => {
        e.preventDefault();

        const respuestas = ["q1", "q2", "q3"].map((nombre) =>
            formQuizTemas.querySelector(`input[name="${nombre}"]:checked`)
        );

        if (respuestas.some((r) => !r)) {
            resultadoQuizTemas.textContent = "Por favor, responde las 3 preguntas antes de calificar.";
            resultadoQuizTemas.style.color = "#b45309";
            return;
        }

        const aciertos = respuestas.filter((r) => r.value === "correcta").length;
        resultadoQuizTemas.textContent = `Obtuviste ${aciertos} de 3 respuestas correctas.`;
        resultadoQuizTemas.style.color = aciertos === 3 ? "#15803d" : "#2c3e50";
    });
}

if (btnLimpiarQuiz && formQuizTemas && resultadoQuizTemas) {
    btnLimpiarQuiz.addEventListener("click", () => {
        formQuizTemas.reset();
        resultadoQuizTemas.textContent = "";
    });
}

inputBuscar.addEventListener("input", filtrarTemas);
selectModulo.addEventListener("change", filtrarTemas);

actualizarProgreso();