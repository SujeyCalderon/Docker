const API_URL = 'http://localhost:8000';

console.log('API_URL usada:', API_URL);

let modalUsuario = null;


document.addEventListener('DOMContentLoaded', function () {
    console.log('Aplicación iniciada - Desarrollado por Sujey Calderón Martínez');

    const modalEl = document.getElementById('modalUsuario');
    if (modalEl) {
        try {
            modalUsuario = new bootstrap.Modal(modalEl);
        } catch (err) {
            console.warn('No se pudo inicializar bootstrap modal:', err);
            modalUsuario = null;
        }
    } else {
        console.info('No se encontró elemento #modalUsuario — la funcionalidad modal se desactiva en esta página.');
    }

    const btnMostrarNombre = document.getElementById('btnMostrarNombre');
    if (btnMostrarNombre) btnMostrarNombre.addEventListener('click', mostrarNombre);

    const btnAgregarUsuario = document.getElementById('btnAgregarUsuario');
    if (btnAgregarUsuario) btnAgregarUsuario.addEventListener('click', abrirModalAgregar);

    const btnGuardar = document.getElementById('btnGuardar');
    if (btnGuardar) btnGuardar.addEventListener('click', guardarUsuario);

    // Cargar usuarios (si existe la tabla)
    const tabla = document.getElementById('tablaUsuarios');
    if (tabla) {
        cargarUsuarios();
    } else {
        console.warn('No se encontró #tablaUsuarios en el DOM — no se cargará la tabla.');
    }
});

// Función para mostrar nombre completo
async function mostrarNombre() {
    function showTempAlert(text) {
        const DURATION_MS = 3000;
        let el = document.getElementById('tempAlert');

        if (el) {
            clearTimeout(el._hideTimer);
            clearTimeout(el._removeTimer);
            el.classList.remove('hide');
            el.innerHTML = `<i class="fas fa-id-card" style="margin-right:6px"></i>${text}`;
        } else {
            // crear nueva alerta
            el = document.createElement('div');
            el.id = 'tempAlert';
            el.innerHTML = `<i class="fas fa-id-card" style="margin-right:6px"></i>${text}`;
            document.body.appendChild(el);
        }

        // programar fade-out y eliminación
        el._hideTimer = setTimeout(() => {
            el.classList.add('hide'); // dispara transición CSS
        }, DURATION_MS);

        el._removeTimer = setTimeout(() => {
            // quitar del DOM
            if (el && el.parentNode) el.parentNode.removeChild(el);
        }, DURATION_MS + 350); // 350ms para dar tiempo a la transición
    }

    try {
        const response = await fetch(`${API_URL}/calderon`);
        if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
        const data = await response.json();
        const nombre = data.nombre_completo ?? '—';
        showTempAlert(nombre);
    } catch (error) {
        console.error('mostrarNombre error:', error);
        showTempAlert('Error al obtener nombre');
    }
}

// Función para cargar usuarios desde la API
async function cargarUsuarios() {
    const tbody = document.getElementById('tablaUsuarios');
    if (!tbody) return;

    tbody.innerHTML = `
        <tr><td colspan="5" class="text-center text-muted"><i class="fas fa-spinner fa-spin"></i> Cargando usuarios...</td></tr>
    `;

    try {
        const response = await fetch(`${API_URL}/usuarios`);
        console.log('Fetch /usuarios -> status:', response.status);

        // intento de leer texto si no es json válido para debugging
        const text = await response.text();
        console.log('Respuesta cruda /usuarios (texto):', text);

        // intentar parsear JSON de forma segura
        let usuarios;
        try {
            usuarios = JSON.parse(text);
        } catch (err) {
            // si no parsea, lanzar para entrar a catch externo
            throw new Error('Respuesta no es JSON válido: ' + err.message);
        }

        console.log('Usuarios parseados:', usuarios);

        // Si backend devuelve { usuarios: [...] }
        if (!Array.isArray(usuarios) && usuarios && Array.isArray(usuarios.usuarios)) {
            usuarios = usuarios.usuarios;
        }

        if (!Array.isArray(usuarios) || usuarios.length === 0) {
            tbody.innerHTML = `
                <tr><td colspan="5" class="text-center text-muted"><i class="fas fa-info-circle"></i> No hay usuarios registrados</td></tr>
            `;
            return;
        }

        tbody.innerHTML = usuarios.map(usuario => {
            const id = usuario.id ?? usuario.user_id ?? '-';
            const nombre = usuario.nombre ?? usuario.first_name ?? '-';
            const apellidos = usuario.apellidos ?? usuario.last_name ?? '-';
            const edad = usuario.edad ?? usuario.age ?? '-';

            return `
                <tr>
                    <td><strong>${id}</strong></td>
                    <td>${nombre}</td>
                    <td>${apellidos}</td>
                    <td>${edad} años</td>
                    <td class="text-center">
                        <button class="btn-action btn-edit" onclick="editarUsuario(${id})" title="Editar usuario"><i class="fas fa-edit"></i></button>
                        <button class="btn-action btn-delete" onclick="eliminarUsuario(${id})" title="Eliminar usuario"><i class="fas fa-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');

    } catch (error) {
        console.error('Error cargando usuarios:', error);
        tbody.innerHTML = `
            <tr><td colspan="5" class="text-center text-danger"><i class="fas fa-exclamation-triangle"></i> Error al cargar usuarios: ${error.message}</td></tr>
        `;
    }
}

// Función para abrir modal de agregar
function abrirModalAgregar() {
    if (!modalUsuario) {
        console.info('Modal no disponible — mostrar formulario en otra vista o abrir add_user.html');
        return;
    }
    document.getElementById('modalTitulo').innerHTML = '<i class="fas fa-user-plus"></i> Agregar Usuario';
    const form = document.getElementById('formUsuario');
    if (form) form.reset();
    const usuarioIdEl = document.getElementById('usuarioId');
    if (usuarioIdEl) usuarioIdEl.value = '';
    modalUsuario.show();
}

// Función para editar usuario
async function editarUsuario(id) {
    try {
        const response = await fetch(`${API_URL}/usuarios`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const usuarios = await response.json();
        const usuario = Array.isArray(usuarios) ? usuarios.find(u => (u.id ?? u.user_id) == id) : null;
        if (!usuario) return mostrarError('Usuario no encontrado para editar');

        // llenar formulario si existe
        const usuarioIdEl = document.getElementById('usuarioId');
        if (usuarioIdEl) usuarioIdEl.value = usuario.id ?? usuario.user_id ?? '';
        const nombreEl = document.getElementById('nombre');
        if (nombreEl) nombreEl.value = usuario.nombre ?? usuario.first_name ?? '';
        const apellidosEl = document.getElementById('apellidos');
        if (apellidosEl) apellidosEl.value = usuario.apellidos ?? usuario.last_name ?? '';
        const edadEl = document.getElementById('edad');
        if (edadEl) edadEl.value = usuario.edad ?? usuario.age ?? '';

        if (modalUsuario) {
            document.getElementById('modalTitulo').innerHTML = '<i class="fas fa-user-edit"></i> Editar Usuario';
            modalUsuario.show();
        }
    } catch (error) {
        mostrarError('Error al cargar usuario: ' + error.message);
    }
}

// Función para guardar usuario (crear o actualizar)
async function guardarUsuario() {
    const idEl = document.getElementById('usuarioId');
    const nombreEl = document.getElementById('nombre');
    const apellidosEl = document.getElementById('apellidos');
    const edadEl = document.getElementById('edad');

    const id = idEl ? idEl.value : '';
    const nombre = nombreEl ? nombreEl.value.trim() : '';
    const apellidos = apellidosEl ? apellidosEl.value.trim() : '';
    const edad = edadEl ? edadEl.value : '';

    if (!nombre || !apellidos || !edad) return mostrarError('Por favor completa todos los campos');
    if (edad < 1 || edad > 120) return mostrarError('La edad debe estar entre 1 y 120 años');

    const usuario = { nombre, apellidos, edad: parseInt(edad) };

    try {
        let response;
        if (id) {
            response = await fetch(`${API_URL}/usuarios/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario)
            });
        } else {
            response = await fetch(`${API_URL}/usuarios`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario)
            });
        }

        if (response.ok) {
            if (modalUsuario) modalUsuario.hide();
            cargarUsuarios();
            mostrarExito(id ? 'Usuario actualizado correctamente' : 'Usuario agregado correctamente');
        } else {
            const text = await response.text();
            throw new Error(`HTTP ${response.status} - ${text}`);
        }
    } catch (error) {
        mostrarError('Error: ' + error.message);
    }
}

// Función para eliminar usuario
async function eliminarUsuario(id) {
    if (!confirm('¿Estás segura de que deseas eliminar este usuario?\n\nEsta acción no se puede deshacer.')) return;
    try {
        const response = await fetch(`${API_URL}/usuarios/${id}`, { method: 'DELETE' });
        if (response.ok) {
            cargarUsuarios();
            mostrarExito('Usuario eliminado correctamente');
        } else {
            const text = await response.text();
            throw new Error(`HTTP ${response.status} - ${text}`);
        }
    } catch (error) {
        mostrarError('Error: ' + error.message);
    }
}


function mostrarError(mensaje) { 
    console.error(mensaje); 
    alert('❌ ' + mensaje); 
}

function mostrarExito(mensaje) { 
    console.log(mensaje); 
    alert('✅ ' + mensaje); 
}


console.log('%c✨ Sistema de Gestión de Usuarios ✨', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cDesarrollado por: Sujey Calderón Martínez', 'color: #38f9d7; font-size: 14px;');
console.log('%cProyecto: Microservicios con Docker Compose', 'color: #4f46e5; font-size: 12px;');