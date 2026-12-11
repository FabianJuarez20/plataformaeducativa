// CP-FUN-004: Cierre de sesión
(function () {
    // Ruta del inicio calculada desde este archivo (sirve también en subcarpetas)
    const inicio = new URL('index.html', document.currentScript.src).href;

    // Si no hay sesión, regresa al inicio sin dejar la página en el historial
    function protegerPagina() {
        if (sessionStorage.getItem('sesionActiva') !== 'si') {
            document.documentElement.style.display = 'none';
            window.location.replace(inicio);
        }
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
