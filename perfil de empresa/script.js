// Referencias Logo
const inputLogo = document.getElementById('inputLogo');
const logoPreview = document.getElementById('logoPreview');
const btnSubir = document.getElementById('btnSubir');
const grupoAcciones = document.getElementById('grupoAcciones');
const previewWrapper = document.getElementById('previewWrapper');

// Referencias Geografía
const selectPais = document.getElementById('selectPais');
const selectDepto = document.getElementById('selectDepto');
const selectCiudad = document.getElementById('selectCiudad');

// --- LÓGICA DE GEOGRAFÍA (API COMPLETA) ---

async function cargarPaises() {
    try {
        const response = await fetch('https://countriesnow.space/api/v0.1/countries/positions');
        const data = await response.json();
        selectPais.innerHTML = '<option value="" selected disabled>Seleccione un país</option>';
        data.data.forEach(p => {
            selectPais.add(new Option(p.name, p.name));
        });
    } catch (e) { console.error("Error países", e); }
}

selectPais.addEventListener('change', async function() {
    selectDepto.innerHTML = '<option value="" selected disabled>Cargando departamentos...</option>';
    selectCiudad.innerHTML = '<option value="" selected disabled>Seleccione un departamento primero</option>';
    try {
        const response = await fetch('https://countriesnow.space/api/v0.1/countries/states', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ country: this.value })
        });
        const data = await response.json();
        selectDepto.innerHTML = '<option value="" selected disabled>Seleccione departamento</option>';
        data.data.states.forEach(s => selectDepto.add(new Option(s.name, s.name)));
    } catch (e) { selectDepto.innerHTML = '<option disabled>No disponible</option>'; }
});

selectDepto.addEventListener('change', async function() {
    selectCiudad.innerHTML = '<option value="" selected disabled>Cargando ciudades...</option>';
    try {
        const response = await fetch('https://countriesnow.space/api/v0.1/countries/state/cities', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ country: selectPais.value, state: this.value })
        });
        const data = await response.json();
        selectCiudad.innerHTML = '<option value="" selected disabled>Seleccione ciudad</option>';
        data.data.forEach(c => selectCiudad.add(new Option(c, c)));
    } catch (e) { selectCiudad.innerHTML = '<option disabled>No disponible</option>'; }
});

// Inicializar países al cargar
cargarPaises();

// --- LÓGICA DEL LOGO ---

function activarSelector() { inputLogo.click(); }

inputLogo.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            logoPreview.src = e.target.result;
            previewWrapper.classList.remove('d-none');
            grupoAcciones.classList.replace('d-none', 'd-flex');
            btnSubir.classList.add('d-none');
        }
        reader.readAsDataURL(file);
    }
});

function quitarLogo() {
    inputLogo.value = ""; 
    logoPreview.src = ""; 
    previewWrapper.classList.add('d-none');
    grupoAcciones.classList.replace('d-flex', 'd-none');
    btnSubir.classList.remove('d-none');
}

// Guardar
document.getElementById('formEmpresa').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Cambios guardados con éxito!');
});