// Funciones generales 

$(document).ready(function () {
    protegerPaginas();
    mostrarNombreUsuario();
    actualizarVistaSaldo();
    configurarLogout();
});

// Usuario actualmente logueado
function obtenerUsuarioActual() {
    return JSON.parse(localStorage.getItem("usuarioLogueado"));
}

// Evita entrar sin iniciar sesión
function protegerPaginas() {
    const paginasProtegidas = [
        "menu.html",
        "deposit.html",
        "desposit.html",
        "sendmoney.html",
        "transactions.html",
        "transaction.html"
    ];

    const paginaActual = window.location.pathname.split("/").pop();
    const usuarioLogueado = obtenerUsuarioActual();

    if (paginasProtegidas.includes(paginaActual) && !usuarioLogueado) {
        window.location.href = "login.html";
    }
}

// Botón de cerrar sesión 
function configurarLogout() {
    if ($("#logout").length > 0) {
        $("#logout").on("click", cerrarSesion);
    }
}

// Cierre sesión actual
function cerrarSesion() {
    localStorage.removeItem("usuarioLogueado");
    window.location.href = "login.html";
}

// Muestra mensajes dinámicos
function mostrarMensaje(tipo, texto) {
    if ($("#mensaje").length === 0) {
        return;
    }

    $("#mensaje").html(`
        <div class="alert alert-${tipo} alert-dismissible fade show">
            ${texto}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `);

    $("#mensaje").hide().fadeIn(300);

    setTimeout(function () {
        $("#mensaje").fadeOut(300, function () {
            $("#mensaje").html("").show();
        });
    }, 3000);
}

// Muestra el nombre del usuario 
function mostrarNombreUsuario() {
    const usuarioActual = obtenerUsuarioActual();

    if (usuarioActual && $("#nombreUsuario").length > 0) {
        $("#nombreUsuario").text(usuarioActual.nombre);
    }
}

// Saldo del usuario 
function obtenerSaldo() {
    const usuarioActual = obtenerUsuarioActual();

    if (!usuarioActual) {
        return 0;
    }

    return Number(localStorage.getItem("saldo_" + usuarioActual.usuario)) || 0;
}

// Guarda el saldo del usuario 
function guardarSaldo(nuevoSaldo) {
    const usuarioActual = obtenerUsuarioActual();

    if (usuarioActual) {
        localStorage.setItem("saldo_" + usuarioActual.usuario, nuevoSaldo);
    }
}

// Actualiza clase .saldo
function actualizarVistaSaldo() {
    if ($(".saldo").length === 0) {
        return;
    }

    const saldo = obtenerSaldo();
    $(".saldo").text("$" + saldo.toLocaleString("es-CL"));
}

//  Transacciones del usuario 
function obtenerTransacciones() {
    const usuarioActual = obtenerUsuarioActual();

    if (!usuarioActual) {
        return [];
    }

    return JSON.parse(localStorage.getItem("transacciones_" + usuarioActual.usuario)) || [];
}

// Guarda las transacciones del usuario 
function guardarTransacciones(transacciones) {
    const usuarioActual = obtenerUsuarioActual();

    if (usuarioActual) {
        localStorage.setItem("transacciones_" + usuarioActual.usuario, JSON.stringify(transacciones));
    }
}

// Registra una nueva transacción
function registrarTransaccion(tipo, descripcion, monto) {
    let transacciones = obtenerTransacciones();

    const nuevaTransaccion = {
        id: Date.now(),
        tipo: tipo,
        descripcion: descripcion,
        monto: monto,
        fecha: new Date().toLocaleString("es-CL")
    };

    transacciones.unshift(nuevaTransaccion);
    guardarTransacciones(transacciones);
}

// Visual para una transacción
function crearTransaccionHTML(transaccion) {
    const claseMonto = transaccion.monto >= 0 ? "amount-positive" : "amount-negative";
    const signo = transaccion.monto >= 0 ? "+" : "-";
    const montoFormateado = Math.abs(transaccion.monto).toLocaleString("es-CL");

    return `
        <article class="transaction-item">
            <div>
                <h4>${transaccion.tipo}</h4>
                <p>${transaccion.descripcion}</p>
                <p>${transaccion.fecha}</p>
            </div>

            <div class="transaction-amount ${claseMonto}">
                ${signo}$${montoFormateado}
            </div>
        </article>
    `;
}