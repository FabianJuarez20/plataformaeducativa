const STORAGE_KEY_REDES = "redes_materiales_completados";
const ID_MATERIAL = "mat-r1-2";

const btnCompletar = document.getElementById("btn-marcar-completado");
const badgeEstado = document.getElementById("badge-estado");
const formQuiz = document.getElementById("form-quiz-r1-2");
const resultadoQuiz = document.getElementById("resultado-quiz");

let completados = JSON.parse(localStorage.getItem(STORAGE_KEY_REDES)) || [];

function refrescarEstado() {
    const estaListo = completados.includes(ID_MATERIAL);
    badgeEstado.textContent = estaListo ? "Estado: Completado" : "Estado: Pendiente";
    badgeEstado.classList.toggle("completado", estaListo);
    btnCompletar.textContent = estaListo ? "Marcar como pendiente" : "Marcar tema como completado";
}

btnCompletar.addEventListener("click", () => {
    if (completados.includes(ID_MATERIAL)) {
        completados = completados.filter((id) => id !== ID_MATERIAL);
    } else {
        completados.push(ID_MATERIAL);
    }
    localStorage.setItem(STORAGE_KEY_REDES, JSON.stringify(completados));
    refrescarEstado();
});

formQuiz.addEventListener("submit", (e) => {
    e.preventDefault();
    const p1 = formQuiz.querySelector('input[name="p1"]:checked');
    const p2 = formQuiz.querySelector('input[name="p2"]:checked');

    if (!p1 || !p2) {
        resultadoQuiz.textContent = "Responde ambas preguntas antes de evaluar.";
        resultadoQuiz.style.color = "#b45309";
        return;
    }

    let puntos = 0;
    if (p1.value === "correcta") puntos++;
    if (p2.value === "correcta") puntos++;

    resultadoQuiz.textContent = `Obtuviste ${puntos} de 2 respuestas correctas.`;
    resultadoQuiz.style.color = puntos === 2 ? "#15803d" : "#1e293b";
});

refrescarEstado();