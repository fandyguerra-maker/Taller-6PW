function mostrarSeccion(nombreSeccion) {
    let secciones = document.querySelectorAll('.seccion');
    secciones.forEach(function(seccion) {
        seccion.classList.remove('activa');
    });
    document.getElementById(nombreSeccion).classList.add('activa');
    
    if (nombreSeccion === 'listado') {
        mostrarListado();
    }
    
    if (nombreSeccion === 'gestion-mascotas') {
        cargarDuenosEnSelect();
    }
}

function validarSoloLetras(texto) {
    let patron = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return patron.test(texto);
}

function validarEmail(email) {
    let patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(email);
}

function validarTelefono(telefono) {
    if (telefono === '') return true;
    let patron = /^\d{8,15}$/;
    return patron.test(telefono);
}

function validarFechaNoFutura(fecha) {
    let fechaSeleccionada = new Date(fecha);
    let fechaHoy = new Date();
    return fechaSeleccionada <= fechaHoy;
}

function obtenerDuenos() {
    let duenos = localStorage.getItem('duenos');
    return duenos ? JSON.parse(duenos) : [];
}

function guardarDuenos(duenos) {
    localStorage.setItem('duenos', JSON.stringify(duenos));
}

function guardarDueno(evento) {
    evento.preventDefault();
    
    let id = document.getElementById('id-dueno').value;
    let nombre = document.getElementById('nombre-dueno').value;
    let correo = document.getElementById('correo-dueno').value;
    let telefono = document.getElementById('telefono-dueno').value;
    let direccion = document.getElementById('direccion-dueno').value;
    
    if (!validarSoloLetras(nombre)) {
        mostrarMensaje('mensaje-dueno', 'El nombre solo debe contener letras', 'error');
        return;
    }
    
    if (!validarEmail(correo)) {
        mostrarMensaje('mensaje-dueno', 'El correo no es válido', 'error');
        return;
    }
    
    if (!validarTelefono(telefono)) {
        mostrarMensaje('mensaje-dueno', 'El teléfono debe tener entre 8 y 15 dígitos', 'error');
        return;
    }
    let duenos = obtenerDuenos();
    let idExiste = duenos.find(function(dueno) {
        return dueno.id === id;
    });
    
    if (idExiste) {
        mostrarMensaje('mensaje-dueno', 'Ya existe un dueño con ese ID', 'error');
        return;
    }
    
    let nuevoDueno = {
        id: id,
        nombre: nombre,
        correo: correo,
        telefono: telefono,
        direccion: direccion
    };
    
    duenos.push(nuevoDueno);
    guardarDuenos(duenos);
    mostrarMensaje('mensaje-dueno', '¡Dueño guardado exitosamente!', 'exito');
    document.getElementById('form-dueno').reset();
}

function obtenerMascotas() {
    let mascotas = localStorage.getItem('mascotas');
    return mascotas ? JSON.parse(mascotas) : [];
}

function guardarMascotas(mascotas) {
    localStorage.setItem('mascotas', JSON.stringify(mascotas));
}

function cargarDuenosEnSelect() {
    let duenos = obtenerDuenos();
    let select = document.getElementById('dueno-asignado');
    
    select.innerHTML = '<option value="">Selecciona un dueño</option>';
    
    duenos.forEach(function(dueno) {
        let option = document.createElement('option');
        option.value = dueno.id;
        option.textContent = dueno.nombre;
        select.appendChild(option);
    });
}


function guardarMascota(evento) {
    evento.preventDefault();
    
    let id = document.getElementById('id-mascota').value;
    let nombre = document.getElementById('nombre-mascota').value;
    let tipo = document.getElementById('tipo-mascota').value;
    let fecha = document.getElementById('fecha-nacimiento').value;
    let duenoId = document.getElementById('dueno-asignado').value;
    
    if (!validarSoloLetras(nombre)) {
        mostrarMensaje('mensaje-mascota', 'El nombre solo debe contener letras', 'error');
        return;
    }
    
    if (!validarFechaNoFutura(fecha)) {
        mostrarMensaje('mensaje-mascota', 'La fecha de nacimiento no puede ser futura', 'error');
        return;
    }

    let mascotas = obtenerMascotas();
    let idExiste = mascotas.find(function(mascota) {
        return mascota.id === id;
    });
    
    if (idExiste) {
        mostrarMensaje('mensaje-mascota', 'Ya existe una mascota con ese ID', 'error');
        return;
    }
    
    let duenos = obtenerDuenos();
    let duenoExiste = duenos.find(function(dueno) {
        return dueno.id === duenoId;
    });
    
    if (!duenoExiste) {
        mostrarMensaje('mensaje-mascota', 'Debes seleccionar un dueño válido', 'error');
        return;
    }
    
    let nuevaMascota = {
        id: id,
        nombre: nombre,
        tipo: tipo,
        fechaNacimiento: fecha,
        duenoId: duenoId
    };
    

    mascotas.push(nuevaMascota);
    guardarMascotas(mascotas);
    
    mostrarMensaje('mensaje-mascota', '¡Mascota guardada exitosamente!', 'exito');
    
    document.getElementById('form-mascota').reset();
}

function mostrarListado() {
    let mascotas = obtenerMascotas();
    let duenos = obtenerDuenos();
    let contenedor = document.getElementById('tabla-mascotas');
    contenedor.innerHTML = '';
    
    if (mascotas.length === 0) {
        contenedor.innerHTML = '<p class="sin-datos">No hay mascotas registradas</p>';
        return;
    }
    
    mascotas.forEach(function(mascota) {
        let dueno = duenos.find(function(d) {
            return d.id === mascota.duenoId;
        });
        
        let tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-mascota';
        
        tarjeta.innerHTML = `
            <h3> ${mascota.nombre}</h3>
            <p><strong>Tipo:</strong> ${mascota.tipo}</p>
            <p><strong>Fecha de Nacimiento:</strong> ${mascota.fechaNacimiento}</p>
            <p><strong>Dueño:</strong> ${dueno ? dueno.nombre : 'No encontrado'}</p>
            ${dueno ? `<p><strong>Correo del Dueño:</strong> ${dueno.correo}</p>` : ''}
        `;
        
        contenedor.appendChild(tarjeta);
    });
}

function mostrarMensaje(idElemento, texto, tipo) {
    let elemento = document.getElementById(idElemento);
    elemento.textContent = texto;
    elemento.className = 'mensaje ' + tipo;

    setTimeout(function() {
        elemento.className = 'mensaje';
    }, 3000);
}

document.addEventListener('DOMContentLoaded', function() {

    localStorage.clear();
    
    let formDueno = document.getElementById('form-dueno');
    if (formDueno) {
        formDueno.addEventListener('submit', guardarDueno);
    }
    

    let formMascota = document.getElementById('form-mascota');
    if (formMascota) {
        formMascota.addEventListener('submit', guardarMascota);
    }
    
    mostrarSeccion('gestion-duenos');
});