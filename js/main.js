
function enviarWhatsApp() {
    // 1. Obtenemos los datos del formulario
    const nombre = document.getElementById('clienteNombre').value;
    const telefono = document.getElementById('clienteTelefono').value;
    const interes = document.getElementById('clienteInteres').value;
    const mensaje = document.getElementById('clienteMensaje').value;

    // --- VALIDACIÓN  ---
    if (nombre === "" || telefono === "" || mensaje === "") {
        Swal.fire({
            title: '¡Ups!',
            text: 'Por favor, completa todos los campos para asesorarte mejor.',
            icon: 'warning',
            confirmButtonColor: '#600000', // Tu Vinotinto
            confirmButtonText: 'Entendido'
        });
        return;
    }

    // Si todo está bien, disparamos el éxito antes de abrir WhatsApp
    Swal.fire({
        title: '¡Perfecto!',
        text: 'Te estamos redirigiendo a nuestro WhatsApp...',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
    });

    // 2. Tu número de WhatsApp (Sin el +, solo números)
    const numeroWhatsApp = "584147087536"; 

    // 3. Creamos el mensaje profesional
    const texto = `Hola *InviertenVenezuela*, mi nombre es *${nombre}*. %0A` +
                  `Me interesa: *${interes}* %0A` +
                  `Mi teléfono es: ${telefono} %0A` +
                  `Mensaje: ${mensaje}`;

    // 4. Creamos el link final
    const url = `https://wa.me/${numeroWhatsApp}?text=${texto}`;

    // 5. Abrimos en una pestaña nueva
    window.open(url, '_blank');
    
    document.getElementById('miFormulario').reset(); // Esto limpia los campos para que quede impecable
}

//PROPIEDADES
function verDetalle(id) {
    const p = propiedades.find(item => item.id === id);
    
    if (p) {
        // 1. Título y Textos
        document.getElementById('tituloModal').innerText = p.titulo;
        document.getElementById('descModal').innerText = p.descripcion;
        document.getElementById('precioModal').innerText = "Precio: " + p.precio;

        // 2. Lógica del Carrusel (Aquí es donde creamos las fotos)
        const contenedorFotos = document.getElementById('imagenesCarrusel');
        let fotosHTML = '';
        
        p.imagenes.forEach((foto, index) => {
            const claseActive = index === 0 ? 'active' : '';
            fotosHTML += `
                <div class="carousel-item ${claseActive}">
                    <img src="${foto}" class="d-block w-100" style="height: 350px; object-fit: cover;">
                </div>
            `;
        });
        
        // Inyectamos las fotos en el contenedor del carrusel
        contenedorFotos.innerHTML = fotosHTML;

        // 3. Configurar WhatsApp
        document.getElementById('btnInteres').onclick = function() {
            const mensaje = encodeURIComponent(`Hola, estoy interesado en la propiedad: ${p.titulo}`);
            window.open(`https://wa.me/584147087536?text=${mensaje}`, '_blank');
        };

        // 4. Mostrar el Modal
        const miModal = new bootstrap.Modal(document.getElementById('modalPropiedad'));
        miModal.show();
    }
}

// PARTE A: Los datos extraídos del catálogo
const propiedades = [
    {
        id: 1,
        titulo: "Clínica Andina",
        tipo: "Comercial",
        ubicacion: "La Concordia",
        precio: "4.000.000 USD",
        descripcion: "Inversión médica de 6 niveles con 5 quirófanos y UCI.",
        imagenes: [
            "assets/img/propiedades/clinica-andina-1.png",
            "assets/img/propiedades/clinica-andina-2.png",
            "assets/img/propiedades/clinica-andina-3.png",
        ]
    },
    // Agrega aquí las demás propiedades del PDF...
];

// PARTE B: La función para crear las tarjetas
function mostrarCatalogo() {
    const contenedor = document.getElementById('contenedor-propiedades');
    let html = '';

    propiedades.forEach(prop => {
        html += `
            <div class="col-md-4">
                <div class="card h-100 card-propiedad border-0 shadow-sm">
                    <img src="${prop.imagenes[0]}" class="card-img-top" style="height:200px; object-fit:cover;">
                    <div class="card-body">
                        <h5 class="fw-bold" style="color:#600000;">${prop.titulo}</h5>
                        <p class="small text-muted">${prop.ubicacion}</p>
                        <button class="btn btn-outline-dark w-100" onclick="verDetalle(${prop.id})">VER MÁS</button>
                    </div>
                </div>
            </div>`;
    });

    contenedor.innerHTML = html;
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', mostrarCatalogo);