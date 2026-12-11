// CP-FUN-004: Cierre de sesión
// CP-FUN-005: Acceso a funciones según el rol
(function () {
    // Ruta del inicio calculada desde este archivo (sirve también en subcarpetas)
    const inicio = new URL('index.html', document.currentScript.src).href;

    // CP-FUN-005: páginas exclusivas de cada perfil (las demás las usan ambos)
    const soloProfesor = [
        'panelmaestro.html', 'perfilmaestro.html', 'lista_de_tareas_maestro.html',
        'guardar_calificaciones_maestro.html', 'reportes_de_progreso_maestro.html',
        'daralta.html', 'evaluaciones.html'
    ];
    const soloAlumno = [
        'panelalumno.html', 'perfilalumno.html', 'lista_de_tareas.html',
        'visualizar_calificaciones.html', 'reportes_de_progreso.html'
    ];
    const panelProfesor = new URL('Maestro/PanelMaestro.html', document.currentScript.src).href;
    const panelAlumno = new URL('PanelAlumno.html', document.currentScript.src).href;

    // Convierte el rol guardado en 'profesor', 'alumno' o null
    function perfilActual() {
        const rol = sessionStorage.getItem('rolUsuario');
        if (rol === 'profesor' || rol === 'maestro') return 'profesor';
        if (rol === 'estudiante' || rol === 'alumno') return 'alumno';
        return null;
    }

    // Si la página no corresponde al perfil, lo envía a su propio panel
    function validarRol() {
        const archivo = decodeURIComponent(window.location.pathname.split('/').pop()).toLowerCase();
        const perfil = perfilActual();
        const esDeProfesor = soloProfesor.includes(archivo);
        const esDeAlumno = soloAlumno.includes(archivo);
        if (!esDeProfesor && !esDeAlumno) return true;           // página compartida
        if (esDeProfesor && perfil === 'profesor') return true;
        if (esDeAlumno && perfil === 'alumno') return true;
        document.documentElement.style.display = 'none';
        window.location.replace(perfil === 'profesor' ? panelProfesor
            : perfil === 'alumno' ? panelAlumno : inicio);
        return false;
    }

    // Si no hay sesión, regresa al inicio sin dejar la página en el historial
    function protegerPagina() {
        if (sessionStorage.getItem('sesionActiva') !== 'si') {
            document.documentElement.style.display = 'none';
            window.location.replace(inicio);
            return;
        }
        validarRol();
    }

    function cerrarSesion(e) {
        e.preventDefault();
        sessionStorage.removeItem('sesionActiva');
        sessionStorage.removeItem('rolUsuario');
        window.location.replace(inicio);
    }

    protegerPagina();
    // También se revisa al volver con el botón Atrás (página guardada en caché)
    window.addEventListener('pageshow', protegerPagina);

    document.addEventListener('DOMContentLoaded', function () {
        const boton = document.createElement('a');
        boton.href = inicio;
        boton.id = 'btnCerrarSesion';
        boton.textContent = 'Cerrar sesión';
        boton.addEventListener('click', cerrarSesion);

        const menu = document.querySelector('nav');
        if (menu) {
            menu.appendChild(boton);
        } else {
            boton.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:1000;' +
                'background:#b91c1c;color:#fff;padding:10px 16px;border-radius:6px;' +
                'font-family:sans-serif;text-decoration:none;';
            document.body.appendChild(boton);
        }
    });
})();