// ===============================
// AUTENTICACIÓN BÁSICA (ALIADO / CENTRAL)
// ===============================
const PASSWORD_ALIADO = "ALIADO2025";
const PASSWORD_CENTRAL = "CENTRAL2025";

function verificarAcceso(rol) {
  const key = `acceso_${rol}`;
  if (localStorage.getItem(key) === "true") return true;

  const pass = prompt(`Ingrese la clave de acceso (${rol.toUpperCase()})`);
  if (
    (rol === "aliado" && pass === PASSWORD_ALIADO) ||
    (rol === "central" && pass === PASSWORD_CENTRAL)
  ) {
    localStorage.setItem(key, "true");
    return true;
  }

  alert("Clave incorrecta");
  return false;
}

// ===============================
// DATA TEMPORAL + LOCALSTORAGE
// ===============================
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
let pedidosDelDia = JSON.parse(localStorage.getItem("pedidosDelDia")) || [];
let ultimoID = pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;

// 🔹 VARIABLES GLOBALES PARA ALIADO
let aliadoSeleccionado = "";
let ciudadSeleccionada = "";

// ===============================
// CERRAR SESIÓN (LIMPIO)
// ===============================
function cerrarSesion(rol) {
  localStorage.removeItem(`acceso_${rol}`);
  sessionStorage.removeItem("aliado_id");
  alert("Sesión cerrada");
  showHome();
}

// ===============================
// MOSTRAR PANEL PRINCIPAL
// ===============================
  function showHome() {
    document.querySelector("#main-panel").innerHTML = `
      <button onclick="showAliado()" class="btn btn-home">
        <svg class="icono" viewBox="0 0 24 24" aria-hidden="true">
          <!-- handshake -->
          <path d="M4 12l3 3c1 1 3 1 4 0l2-2 3 3c1 1 3 1 4 0l1-1"
                stroke="currentColor"
                stroke-width="2"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"/>
        </svg>
        Aliado
      </button>
  
      <button onclick="showCentral()" class="btn btn-home">
        <svg class="icono" viewBox="0 0 24 24" aria-hidden="true">
          <!-- building -->
          <path d="M3 21h18M6 21V3h12v18M9 7h2M9 11h2M9 15h2M13 7h2M13 11h2M13 15h2"
                stroke="currentColor"
                stroke-width="2"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"/>
        </svg>
        Central
      </button>
    `;
  }

// ===============================
// PANEL ALIADO
// ===============================
function showAliado() {

  // 1️⃣ SIEMPRE pedir clave primero
  if (!verificarAcceso("aliado")) return;

  // 2️⃣ IDENTIFICAR ALIADO (una vez por sesión)
  if (!sessionStorage.getItem("aliado_id")) {
    const aliadoId = prompt("Ingresa el nombre de tu negocio (ej: Panadería San José)");

    if (!aliadoId || !aliadoId.trim()) {
      alert("Debes ingresar el nombre del aliado");
      cerrarSesion("aliado");
      return;
    }

    sessionStorage.setItem("aliado_id", aliadoId.trim());
  }

  document.querySelector("#main-panel").innerHTML = `
  <h2>Panel Aliado</h2>

  <button onclick="showCrearComanda()" class="btn-home">
    <svg class="icono" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>
    Crear comanda
  </button>

  <button onclick="showHistorialAliado()" class="btn-home">
    <svg class="icono" viewBox="0 0 24 24">
      <path d="M3 3h18v18H3zM7 7h10M7 11h10M7 15h6"
        stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>
    Historial
  </button>

  <button onclick="cerrarSesion('aliado')" class="btn-home">
    <svg class="icono" viewBox="0 0 24 24">
      <path d="M16 17l5-5-5-5M21 12H9M12 19H5V5h7"
        stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>
    Cerrar sesión
  </button>

  <button onclick="showHome()" class="btn-home">
    <svg class="icono" viewBox="0 0 24 24">
      <path d="M3 12l9-9 9 9M9 21V9h6v12"
        stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>
    Volver al Home
  </button>
`;
}


// ===============================
// CREAR COMANDA
// ===============================
function showCrearComanda() {
  const html = `
    <h2>Nueva Comanda</h2>

    <div class="form-comanda">
    <label>Nombre del cliente</label>
    <input id="c_nombre" type="text">
    <label>direccion</label>
    <textarea id="c_direccion"></textarea>
    <label>telefono</label>
    <input id="c_telefono" type="text">
    <label>Ciudad del aliado</label>
    <select id="c_ciudad">
      <option value="">Seleccionar ciudad</option>
      <option value="Maracay">Maracay</option>
      <option value="Turmero">Turmero</option>
      <option value="Cagua">Cagua</option>
      <option value="Villa de Cura">Villa de Cura</option>
      <option value="San Juan de los morros">San Juan de los morros</option>
    </select>
    <label>Nombre del aliado</label>
    <input id="c_aliado" type="text" placeholder="Ej: Panadería San José">
    <label>Productos (descripción libre)</label>
    <input id="c_productos"type="text" placeholder="Ej: 5 hamburguesas">
    <label>Costo del servicio ($)</label>
    <input id="c_total" type="number" step="0.5" min="0">
    <label>Observación</label>
    <textarea id="c_observacion"></textarea>
    </div>

    <div class="botones-comanda">
    ...
  </div>

    <div class="botones-comanda">
      <button onclick="enviarComanda()" class="btn-home">
        <svg class="icono" viewbox="0 0 24 24"><path d="M5 12h14M12 5v14" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        Enviar comanda
      </button>
      <button onclick="showAliado()" class="btn-home">
        <svg class="icono" viewBox="0 0 24 24"><path d="M3 12l9-9 9 9M9 21V9h6v12" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        Volver
      </button>
    </div>
  `;

  const panel = document.querySelector("#main-panel");
  panel.innerHTML = html;

  // Eventos de selección
  document.querySelector("#c_aliado").addEventListener("input", e => aliadoSeleccionado = e.target.value);
  document.querySelector("#c_ciudad").addEventListener("change", e => ciudadSeleccionada = e.target.value);
}

// ===============================
// PROCESAR COMANDA
// ===============================
function enviarComanda() {
  let now = new Date();
  let fechaHora = now.toLocaleString("es-VE", { hour12: false });
  let timestamp = now.getTime();

  let pedido = {
    id: ultimoID++,
    nombre: document.querySelector("#c_nombre").value,
    direccion: document.querySelector("#c_direccion").value,
    telefono: document.querySelector("#c_telefono").value,
    productos: document.querySelector("#c_productos").value,
    total: document.querySelector("#c_total").value,
    observacion: document.querySelector("#c_observacion").value,
    fechaHora: fechaHora,
    fechaObj: now,
    timestamp: timestamp,
    entregado: false,
    aliado: aliadoSeleccionado,
    aliadoId: sessionStorage.getItem("aliado_id"),
    ciudad: ciudadSeleccionada
  };

  // 🔹 Guardar localmente
  pedidos.push(pedido);
  guardarPedidos();
  agregarPedidoDelDia(pedido);

  // 🔹 Guardar en Firebase
  guardarComandaFirebase(pedido)
    .then(() => console.log("✅ Comanda enviada a Firebase"))
    .catch((err) => console.error("❌ Error enviando a Firebase:", err));

  alert("Comanda enviada a la central");
  showAliado();
}

// ===============================
// GUARDAR EN LOCALSTORAGE
// ===============================
function guardarPedidos() {
  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

// ===============================
// PANEL CENTRAL
// ===============================
function showCentral() {
  if (!verificarAcceso("central")) return;

  document.querySelector("#main-panel").innerHTML = `
    <h2>Panel Central</h2>
    <button onclick="showPedidosCentral()" class="btn-home">Ver pedidos</button>
    <button onclick="showPedidosDelDia()" class="btn-home">Pedidos del Día</button>
    <button onclick="showHistorial()" class="btn-home">Historial</button>
    <button onclick="cerrarSesion('central')" class="btn-home">Cerrar sesión</button>
    <button onclick="showHome()" class="btn-home">Volver al Home</button>
  `;
}

// ===============================
// LISTA DE PEDIDOS (Panel Central)
// ===============================
function showPedidosCentral() {
  let html = `<h2>Pedidos Recibidos</h2>`;
  let pedidosPendientes = pedidos.filter(p => !p.entregado);

  if (pedidosPendientes.length === 0) {
    html += `<p>No hay pedidos aún.</p>`;
  } else {
    pedidosPendientes.forEach(p => {
      html += `
        <div class="pedido-box">
          <strong>Pedido #${p.id}</strong><br>
          Cliente: ${p.nombre}<br>
          <button onclick="verPedido(${p.id})" class="btn-home">Ver</button>
          <button onclick="marcarEntregado(${p.id})" class="btn-home">Marcar entregado</button>
        </div>
      `;
    });
  }

  html += `<button onclick="showCentral()" class="btn-home">Volver</button>`;
  document.querySelector("#main-panel").innerHTML = html;
}

// ===============================
// MARCAR PEDIDO ENTREGADO
// ===============================
function marcarEntregado(id) {
  let pedido = pedidos.find(p => p.id === id);
  if (pedido) {
    pedido.entregado = true;
    guardarPedidos();
    showPedidosCentral();
  }
}

// ===============================
// PEDIDOS DEL DÍA
// ===============================
function guardarPedidosDelDia() {
  localStorage.setItem("pedidosDelDia", JSON.stringify(pedidosDelDia));
}

function agregarPedidoDelDia(pedido) {
  pedidosDelDia.unshift(pedido); // nuevo arriba
  guardarPedidosDelDia();
}

function showPedidosDelDia() {
  let html = `
    <h2>Pedidos del Día</h2>
    <p>Pedidos generados hoy, se reinician automáticamente a las 5:00 a.m.</p>
  `;

  if (pedidosDelDia.length === 0) {
    html += `<p>No hay pedidos hoy.</p>`;
  } else {
    pedidosDelDia.forEach(p => {
      html += `
        <div class="pedido-box ${p.entregado ? 'entregado' : ''}">
          <strong>Pedido #${p.id}</strong><br>
          Cliente: ${p.nombre}<br>
          Dirección: ${p.direccion}<br>
          Teléfono: ${p.telefono}<br>
          Aliado: ${p.aliado || 'N/A'}<br>
          Ciudad: ${p.ciudad || 'N/A'}<br>
          Productos: ${p.productos}<br>
          Total: $${p.total}<br>
          Observación: ${p.observacion || 'N/A'}<br>
          Fecha/Hora: ${p.fechaHora}<br>
          ${
            !p.entregado
              ? `<button onclick="marcarEntregadoDelDia(${p.id})" class="btn-home">Marcar entregado</button>`
              : `<span style="color:#0f0;font-weight:bold;">✔ Entregado</span>`
          }
        </div>
      `;
    });
  }

  html += `<button onclick="showCentral()" class="btn-home">Volver</button>`;
  document.querySelector("#main-panel").innerHTML = html;
}

function marcarEntregadoDelDia(id) {
  let pedido = pedidosDelDia.find(p => p.id === id);
  if (pedido) {
    pedido.entregado = true;
    guardarPedidosDelDia();
    showPedidosDelDia();
  }
}

// ===============================
// LIMPIEZA AUTOMÁTICA 5:00 AM
// ===============================
function limpiarPedidosDelDia() {
  let ahora = new Date();
  if (ahora.getHours() === 5 && ahora.getMinutes() === 0) {
    pedidosDelDia = [];
    guardarPedidosDelDia();
  }
}
setInterval(limpiarPedidosDelDia, 60000);

// ===============================
// VISTA DE PEDIDO + WHATSAPP
// ===============================
function verPedido(id) {
  let p = pedidos.find(x => x.id === id);

  let plantilla =
`📦 *COMANDA #${p.id}*
👤 Cliente: ${p.nombre}
📍 Dirección: ${p.direccion}
📞 Teléfono: ${p.telefono}
🏪 Aliado: ${p.aliado}
🌆 Ciudad: ${p.ciudad}
🛒 Productos:
${p.productos}
💵 Total: $${p.total}
📝 Observación: ${p.observacion || 'N/A'}
⏱️ Fecha: ${p.fechaHora}
`;

  window.currentPlantilla = encodeURIComponent(plantilla);

  document.querySelector("#main-panel").innerHTML = `
    <h2>Pedido #${p.id}</h2>
    <pre>${plantilla}</pre>
    <button onclick="selectRepartidor()" class="btn-home">Enviar repartidor</button>
    <button onclick="showPedidosCentral()" class="btn-home">Volver</button>
  `;
}

// ===============================
// SELECCIÓN DE REPARTIDOR
// ===============================
function selectRepartidor() {
  let ciudadPedido = ciudadSeleccionada;
  let html = `<h2>Seleccionar Repartidor (${ciudadPedido})</h2>`;

  let repartidores = {
    "Villa de Cura": [
      { nombre: "Repartidor 1", numero: "584243697522" },
      { nombre: "Repartidor 2", numero: "584128520780" }
    ],
    "Cagua": [
      { nombre: "Repartidor 3", numero: "" },
      { nombre: "Repartidor 4", numero: "" }
    ]
  };

  if (repartidores[ciudadPedido]) {
    repartidores[ciudadPedido].forEach(r => {
      html += `<button class="btn-home" onclick="sendWhatsApp('${r.numero}')">🛵 ${r.nombre}</button>`;
    });
  } else {
    html += `<p>No hay repartidores disponibles.</p>`;
  }

  html += `<button onclick="showCentral()" class="btn-home">Volver</button>`;
  document.querySelector("#main-panel").innerHTML = html;
}

// ===============================
// ENVIAR WHATSAPP
// ===============================
function sendWhatsApp(numero) {
  if (!numero) {
    alert("No hay número configurado.");
    return;
  }
  window.open(`https://wa.me/${numero}?text=${window.currentPlantilla}`, "_blank");
}

// ===============================
// HISTORIAL + FILTROS
// ===============================
function showHistorial(filtroAliado = false) {
  let html = `
    <h2>Historial de pedidos ${filtroAliado ? '(Aliado)' : '(Central)'}</h2>
    <label>Fecha inicio:</label>
    <input type="date" id="fechaInicio">
    <label>Fecha fin:</label>
    <input type="date" id="fechaFin">
    <button class="btn-home" onclick="aplicarFiltro()">Aplicar filtro</button>
    <div id="historial-contenedor"></div>
    <button onclick="${filtroAliado ? 'showAliado()' : 'showCentral()'}" class="btn-home">Volver</button>
  `;
  document.querySelector("#main-panel").innerHTML = html;
}

// ===============================
// FILTRO FUNCIONAL
// ===============================
function aplicarFiltro() {
  let inicio = document.querySelector("#fechaInicio").value;
  let fin = document.querySelector("#fechaFin").value;
  let contenedor = document.querySelector("#historial-contenedor");

  if (!inicio || !fin) {
    alert("Selecciona ambas fechas.");
    return;
  }

  let fechaInicio = new Date(inicio + "T00:00:00");
  let fechaFin = new Date(fin + "T23:59:59");

  let pedidosFiltrados = pedidos.filter(
    p => p.timestamp >= fechaInicio.getTime() && p.timestamp <= fechaFin.getTime()
  );
  
  // 🔐 FILTRO AUTOMÁTICO PARA HISTORIAL DEL ALIADO
  const aliadoIdSesion = sessionStorage.getItem("aliado_id");
  if (aliadoIdSesion) {
    pedidosFiltrados = pedidosFiltrados.filter(
      p => p.aliadoId === aliadoIdSesion
    );
  }

  let html = "";

  if (pedidosFiltrados.length === 0) {
    html = `<p>No hay registros en este rango.</p>`;
  } else {
    pedidosFiltrados.forEach(p => {
      html += `
        <div class="pedido-box historial ${p.entregado ? 'entregado' : ''}">
          <strong>Pedido #${p.id}</strong><br>
          Cliente: ${p.nombre}<br>
          Dirección: ${p.direccion}<br>
          Teléfono: ${p.telefono}<br>
          Aliado:   ${p.aliado}<br>
          Ciudad:  ${p.ciudad || 'N/A'}<br>
          Productos: ${p.productos}<br>
          Total: $${p.total}<br>
          Observación: ${p.observacion || 'N/A'}<br>
          Fecha/Hora: ${p.fechaHora}<br>
          ${p.entregado ? `<span style="color:#0f0;font-weight:bold;">✔ Entregado</span>` : ''}
        </div>
      `;
    });
  }

  contenedor.innerHTML = html;
}

// ===============================
// HISTORIAL ALIADO
// ===============================
function showHistorialAliado() {
  showHistorial(true);
}

// ===============================
// INYECCIÓN: LIMPIEZA AUTOMÁTICA DE SESIÓN
// ===============================
(function limpiarSesionAlIniciar() {
  localStorage.removeItem('acceso_aliado');
  localStorage.removeItem('acceso_central');
  sessionStorage.removeItem('aliado_id');
})();

// ===============================
// INICIO
// ===============================
showHome()
