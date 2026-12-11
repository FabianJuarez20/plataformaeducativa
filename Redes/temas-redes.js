const STORAGE_KEY_REDES = "redes_materiales_completados";

const inputBuscarRedes = document.getElementById("buscar-tema-redes");
const selectModuloRedes = document.getElementById("filtro-unidad-redes");
const bloquesModuloRedes = document.querySelectorAll(".bloque-modulo");
const itemsMaterialRedes = document.querySelectorAll(".item-material");
const checkboxesRedes = document.querySelectorAll(".check-completado-redes");
const botonesPreviewRedes = document.querySelectorAll(".btn-vista-previa-redes");
const panelPreviewRedes = document.getElementById("panel-vista-previa-redes");
const resumenProgresoRedes = document.getElementById("resumen-progreso-redes");
const sinCoincidenciasRedes = document.getElementById("sin-coincidencias-redes");

const formQuizRedes = document.getElementById("form-quiz-redes");
const btnLimpiarQuizRedes = document.getElementById("btn-limpiar-quiz-redes");
const resultadoQuizRedes = document.getElementById("resultado-quiz-redes");

let completadosRedes = JSON.parse(localStorage.getItem(STORAGE_KEY_REDES)) || [];

function actualizarProgresoRedes() {
    const total = itemsMaterialRedes.length;
    const hechos = completadosRedes.length;
    resumenProgresoRedes.textContent = `Progreso: ${hechos} de ${total} materiales completados`;

    itemsMaterialRedes.forEach((item) => {
        const id = item.dataset.id;
        const marcado = completadosRedes.includes(id);
        item.classList.toggle("completado", marcado);
        const check = item.querySelector(".check-completado-redes");
        if (check) check.checked = marcado;
    });
}

function filtrarTemasRedes() {
    const texto = inputBuscarRedes.value.trim().toLowerCase();
    const moduloSeleccionado = selectModuloRedes.value;
    let totalVisibles = 0;

    bloquesModuloRedes.forEach((bloque) => {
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

    sinCoincidenciasRedes.hidden = totalVisibles > 0;
}

checkboxesRedes.forEach((chk) => {
    chk.addEventListener("change", () => {
        const id = chk.dataset.id;
        if (chk.checked && !completadosRedes.includes(id)) {
            completadosRedes.push(id);
        } else if (!chk.checked) {
            completadosRedes = completadosRedes.filter((itemId) => itemId !== id);
        }
        localStorage.setItem(STORAGE_KEY_REDES, JSON.stringify(completadosRedes));
        actualizarProgresoRedes();
    });
});

botonesPreviewRedes.forEach((btn) => {
    btn.addEventListener("click", () => {
        const articulo = btn.closest(".item-material");
        const { titulo, resumen, url } = articulo.dataset;

        panelPreviewRedes.innerHTML = `
            <h3>${titulo}</h3>
            <p>${resumen}</p>
            <a href="${url}" class="panel-vista-previa__enlace">Abrir material →</a>
        `;
    });
});

if (formQuizRedes && resultadoQuizRedes) {
    formQuizRedes.addEventListener("submit", (e) => {
        e.preventDefault();

        const respuestas = ["r1", "r2", "r3"].map((nombre) =>
            formQuizRedes.querySelector(`input[name="${nombre}"]:checked`)
        );

        if (respuestas.some((r) => !r)) {
            resultadoQuizRedes.textContent = "Por favor, responde las 3 preguntas antes de calificar.";
            resultadoQuizRedes.style.color = "#b45309";
            return;
        }

        const aciertos = respuestas.filter((r) => r.value === "correcta").length;
        resultadoQuizRedes.textContent = `Obtuviste ${aciertos} de 3 respuestas correctas.`;
        resultadoQuizRedes.style.color = aciertos === 3 ? "#15803d" : "#2c3e50";
    });
}

if (btnLimpiarQuizRedes && formQuizRedes && resultadoQuizRedes) {
    btnLimpiarQuizRedes.addEventListener("click", () => {
        formQuizRedes.reset();
        resultadoQuizRedes.textContent = "";
    });
}

inputBuscarRedes.addEventListener("input", filtrarTemasRedes);
selectModuloRedes.addEventListener("change", filtrarTemasRedes);

actualizarProgresoRedes();