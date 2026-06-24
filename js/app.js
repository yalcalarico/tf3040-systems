const TIPO_VEHICULO_STORAGE_KEY = 'tf3040_tipos_vehiculo';
const COMPANIAS_TARIFAS_STORAGE_KEY = 'tf3040_companias_tarifas';

const tipoVehiculoMapDefault = {
    '4X4': '4x4',
    'AUTO': 'Auto',
    'CAMION': 'Camión',
    'CAMIÓN': 'Camión',
    'CHASIS C/CABINA': 'Camión',
    'FAMILIAR': 'Auto',
    'FURGON': '4x4',
    'FURGONETA': '4x4',
    'MOTO': 'Moto',
    'MOTOCICLETA': 'Moto',
    'MOTONETA / SCOOTER': 'Moto',
    'MOTONETA/SCOOTER': 'Moto',
    'PICK-UP': '4x4',
    'PICK-UP CABINA DOBLE': '4x4',
    'PICK-UP CABINA SIMPLE': '4x4',
    'PICK-UP CABINA YMEDIA': '4x4',
    'RURAL 5 PUERTAS': 'Auto',
    'SCOOTER': 'Moto',
    'SEDAN 4 PUERTAS': 'Auto',
    'SEDAN 5 PUERTAS': 'Auto',
    'SEDAN 3 PUERTAS': 'Auto',
    'TODO TERRENO': '4x4',
    'COUPE': 'Auto'
};

const companiasTarifasDefault = [
    { compania: 'ALLIANZ', auto: '$39.600', cuatroXcuatro: '$51.700', utilitario: '$51.700', moto: '$19.800', camion: '$72.000', razonSocial: 'Allianz Arg. Cia. De Seguros', cuit: '30-50003721-7', direccion: 'Av.Corrientes 299 Caba', tipoCobro: 'Mes adelantado', tc: 'MA', autoMoreno: '$39.600', cuatroXcuatroMoreno: '$51.700', utilitarioMoreno: '$51.700', motoMoreno: '$19.800', camionMoreno: '$72.000' },
    { compania: 'CHUBB', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Ace Seguro SA', cuit: '30-50001626-0', direccion: 'Av.L.N.Alem 855 Piso 19- CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'Berkley', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Berkley International Seguros SA', cuit: '30-50003578-8', direccion: 'Facturación:Mitre 699/ Rosario-Santa Fé// Oficina Bs.As: Carlos Pellegrini 1023 cp: 1009 CABA // hasta las 14 horas.', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'LA SEGUNDA', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'La Segunda Coop. LTDA de Seg. Grales.', cuit: '30-50001770-4', direccion: 'Facturación: Juan. M Rosas 957 - Rosario-Santa Fé, // Oficina Bs.As: Independencia 3977', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'Libra', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'LIBRA', cuit: '30-71233282-0', direccion: 'Oalzabal 1515 piso 11 depto 11', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'SANCOR', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Sancor', cuit: '30-50004946-0', direccion: 'Ruta Nac 34 KM 257 0, Sunchales, Santa Fe', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$65.604', cuatroXcuatroMoreno: '$85.289', utilitarioMoreno: '$85.289', motoMoreno: '$32.803', camionMoreno: '$130.100' },
    { compania: 'INTEGRITY', auto: '$65.604', cuatroXcuatro: '$85.289', utilitario: '$85.289', moto: '$32.803', camion: '$130.100', razonSocial: 'Integrity', cuit: '30-70496198-3', direccion: 'PASEO COLON AV. 357 Piso:- Dpto:- S:- T:- M:- Caba', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'MAPFRE FLOTA', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'MAPFRE Unidad de Servicios, S.A', cuit: '30-50000753-9', direccion: 'Alfrerez Bouchard 4191 1605 Munro', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'NACIÓN', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$121.000', razonSocial: 'Nación Seguros SA', cuit: '30-67856116-5', direccion: 'San Martín 913, 5°piso, CABA', tipoCobro: 'Mes adelantado', tc: 'MA', autoMoreno: '$57.047', cuatroXcuatroMoreno: '$74.164', utilitarioMoreno: '$74.164', motoMoreno: '$28.524', camionMoreno: '$114.094' },
    { compania: 'SMG', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'SMG Cia. Arg. de Seguros SA', cuit: '30-50003196-0', direccion: 'Av.Corrientes 1865, PB- CABA', tipoCobro: 'Mes adelantado', tc: 'MA', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'ORBIS', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Orbis Compañía de seguros SA.', cuit: '30-50005666-1', direccion: 'Yerbal 1200 (B1607AHH) Villa Adelina, Buenos Aires', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'GALICIA SEGUROS (Ex-SURA)', auto: '$57.000', cuatroXcuatro: '$92.000', utilitario: '$92.000', moto: '$32.000', camion: '$108.000', razonSocial: 'Seguros Sura SA', cuit: '30-50000012-7', direccion: 'Cecilia Grierson 255 1º - Edificio Madero Riverside - Pto Madero- CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$57.000', cuatroXcuatroMoreno: '$92.000', utilitarioMoreno: '$92.000', motoMoreno: '$32.000', camionMoreno: '$108.000' },
    { compania: 'BAJA - SURA', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Seguros Sura SA', cuit: '30-50000012-7', direccion: 'Cecilia Grierson 255 1º - Edificio Madero Riverside - Pto Madero- CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'IUNIGO', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'IUNIGO', cuit: '30-71180297-1', direccion: 'Av. Leandro N. Alem 621 - CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'GALENO (Directo)', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Galeno', cuit: '30-71439519-6', direccion: 'AV. Rawson de Delepiane, Elvira 150 Piso 1° - CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'SEGURCOOP', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Segurcoop', cuit: '30-500057277-7', direccion: '', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'Triunfo', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'TRIUNFO COOPERATIVA DE SEGUROS LIMITADA', cuit: '30-50006577-6', direccion: 'AV. Rawson de Delepiane, Elvira 150 Piso 1° - CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'PRUDENCIA', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'Prudencia', cuit: '30-50004359-4', direccion: '25 DE MAYO 489 Piso:6 1002-CIUDAD AUTONOMA BUENOS AIRES', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'PROVIDENCIA', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', razonSocial: 'PROVIDENCIA', cuit: '30-67729047-8', direccion: '', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'NG SOLUCIONES', auto: '$65.604', cuatroXcuatro: '$85.289', utilitario: '$85.289', moto: '$32.803', camion: '$130.100', razonSocial: 'NG SOLUCIONES', cuit: '', direccion: 'Ciudad Autonoma Buenos Aires', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$65.604', cuatroXcuatroMoreno: '$85.289', utilitarioMoreno: '$85.289', motoMoreno: '$32.803', camionMoreno: '$130.100' }
];

function loadFromStorage(key, defaultValue) {
    try {
        const stored = localStorage.getItem(key);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error('Error loading from localStorage:', e);
    }
    return defaultValue;
}

function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

let tipoVehiculoMap = loadFromStorage(TIPO_VEHICULO_STORAGE_KEY, tipoVehiculoMapDefault);
let tiposVehiculo = Object.entries(tipoVehiculoMap).map(([tipo, facturacion]) => ({
    tipoVehiculo: tipo,
    tipoFacturacion: facturacion
}));

let companiasTarifas = loadFromStorage(COMPANIAS_TARIFAS_STORAGE_KEY, companiasTarifasDefault);

let baseDatos = [];
let baseDatosProcesada = [];
let columnasExcel = [];

const navLinks = document.querySelectorAll('.nav-link');
const sectionFacturacion = document.getElementById('section-facturacion');
const sectionTablasEstaticas = document.getElementById('section-tablas-estaticas');

const uploadZone = document.getElementById('upload-zone');
const fileInput = document.getElementById('file-input');
const uploadInfo = document.getElementById('upload-info');
const fileName = document.getElementById('file-name');
const fileRows = document.getElementById('file-rows');
const btnClearFile = document.getElementById('btn-clear-file');
const cardBaseDatos = document.getElementById('card-base-datos');
const bdBody = document.getElementById('bd-body');
const buscarBd = document.getElementById('buscar-bd');
const bdTotal = document.getElementById('bd-total');
const btnToggleBd = document.getElementById('btn-toggle-bd');
const bdTableContainer = document.getElementById('bd-table-container');

const cardFiltrar = document.getElementById('card-filtrar');
const filtroCompania = document.getElementById('filtro-compania');
const filtroDesde = document.getElementById('filtro-desde');
const filtroFinMes = document.getElementById('filtro-fin-mes');
const filtroMesCurso = document.getElementById('filtro-mes-curso');
const filtroMesAdelantado = document.getElementById('filtro-mes-adelantado');
const btnFacturar = document.getElementById('btn-facturar');

const cardResultado = document.getElementById('card-resultado-filtrado');
const resultadoBody = document.getElementById('resultado-body');
const resultadoTotal = document.getElementById('resultado-total');
const btnExportPdf = document.getElementById('btn-export-pdf');
const btnExportExcel = document.getElementById('btn-export-excel');

let datosFiltrados = [];

const tiposVehiculoBody = document.getElementById('tipos-vehiculo-body');
const tiposTotal = document.getElementById('tipos-total');
const btnToggleTipos = document.getElementById('btn-toggle-tipos');
const tiposTableContainer = document.getElementById('tipos-table-container');

const companiasBody = document.getElementById('companias-body');
const companiasTotal = document.getElementById('companias-total');
const btnToggleCompanias = document.getElementById('btn-toggle-companias');
const companiasTableContainer = document.getElementById('companias-table-container');

btnToggleTipos.addEventListener('click', () => {
    const isHidden = tiposTableContainer.style.display === 'none';
    tiposTableContainer.style.display = isHidden ? 'block' : 'none';
    btnToggleTipos.textContent = isHidden ? '−' : '+';
});

btnToggleCompanias.addEventListener('click', () => {
    const isHidden = companiasTableContainer.style.display === 'none';
    companiasTableContainer.style.display = isHidden ? 'block' : 'none';
    btnToggleCompanias.textContent = isHidden ? '−' : '+';
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const section = link.dataset.section;
        sectionFacturacion.style.display = section === 'facturacion' ? 'flex' : 'none';
        sectionTablasEstaticas.style.display = section === 'tablas-estaticas' ? 'flex' : 'none';
    });
});

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) procesarArchivo(file);
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) procesarArchivo(file);
});

btnClearFile.addEventListener('click', () => {
    baseDatos = [];
    baseDatosProcesada = [];
    columnasExcel = [];
    fileInput.value = '';
    uploadInfo.style.display = 'none';
    uploadZone.style.display = 'flex';
    cardBaseDatos.style.display = 'none';
    cardFiltrar.style.display = 'none';
    cardResultado.style.display = 'none';
    bdTableContainer.style.display = 'block';
    btnToggleBd.textContent = '−';
});

btnToggleBd.addEventListener('click', () => {
    const isHidden = bdTableContainer.style.display === 'none';
    bdTableContainer.style.display = isHidden ? 'block' : 'none';
    btnToggleBd.textContent = isHidden ? '−' : '+';
});

buscarBd.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    if (!query) {
        renderBaseDatos(baseDatosProcesada);
        return;
    }
    const filtrados = baseDatosProcesada.filter(row =>
        Object.values(row).some(val =>
            String(val).toLowerCase().includes(query)
        )
    );
    renderBaseDatos(filtrados);
});

filtroDesde.addEventListener('change', () => {
    if (filtroDesde.value) {
        const fecha = new Date(filtroDesde.value + 'T00:00:00');
        const finMes = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0);
        filtroFinMes.value = formatDateInput(finMes);

        const hoy = new Date();
        filtroMesCurso.value = formatDateInput(new Date(hoy.getFullYear(), hoy.getMonth(), 1));

        const mesAdelantado = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 1);
        filtroMesAdelantado.value = mesAdelantado.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' });
    } else {
        filtroFinMes.value = '';
        filtroMesCurso.value = '';
        filtroMesAdelantado.value = '';
    }
});

btnFacturar.addEventListener('click', () => {
    const compania = filtroCompania.value;
    const fechaHasta = filtroFinMes.value ;

    if (!compania) {
        alert('Seleccioná una compañía');
        return;
    }

    let filtrados = baseDatosProcesada.filter(row => row.compania === compania);

    if (fechaHasta) {
        const partes = fechaHasta.split('/');
        const hasta = new Date(partes[2], partes[1] - 1, parseInt(partes[0]), 23, 59, 59);
        filtrados = filtrados.filter(row => {
            const fechaIngreso = parseExcelDate(row.fechaIngreso);
            const fechaEgreso = parseExcelDate(row.fechaEgreso);
            if (!fechaIngreso) return false;
            return fechaIngreso < hasta 
                && (
                        !fechaEgreso || 
                        (fechaEgreso.getMonth() === hasta.getMonth() && fechaEgreso.getFullYear() === hasta.getFullYear()) ||
                        row.fotos.toString().toLowerCase().includes('en guarda')
                    );
        });
    }

    datosFiltrados = filtrados;
    renderResultado(filtrados);
    cardResultado.style.display = 'block';
});

btnExportPdf.addEventListener('click', () => exportarPDF());
btnExportExcel.addEventListener('click', () => exportarExcel());

function procesarArchivo(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

        if (jsonData.length > 0) {
            columnasExcel = jsonData[0];
            baseDatos = jsonData.slice(1).filter(row => row.some(cell => cell !== undefined && cell !== ''));

            fileName.textContent = file.name;
            fileRows.textContent = baseDatos.length + ' registros encontrados';
            uploadZone.style.display = 'none';
            uploadInfo.style.display = 'flex';

            procesarBaseDatos();
            cardBaseDatos.style.display = 'block';
            cardFiltrar.style.display = 'block';
            bdTableContainer.style.display = 'block';
            btnToggleBd.textContent = '−';
            renderBaseDatos(baseDatosProcesada);
            cargarCompanias();
        }
    };
    reader.readAsArrayBuffer(file);
}

function cargarCompanias() {
    const companias = [...new Set(baseDatosProcesada.map(row => row.compania).filter(c => c))];
    companias.sort();
    filtroCompania.innerHTML = '<option value="">Seleccionar...</option>';
    companias.forEach(c => {
        const option = document.createElement('option');
        option.value = c;
        option.textContent = c;
        filtroCompania.appendChild(option);
    });
}

function procesarBaseDatos() {
    baseDatosProcesada = baseDatos.map((row, index) => {
        const compania = row[2] || '';
        const siniestro = row[5] || '0';
        const chasis = row[11] || '';
        const marca = row[6] || '';
        const modelo = row[7] || '';
        const vehiculo = (marca + ' ' + modelo).trim();
        const patente = row[0] || '';
        const interno = row[1] || '';
        const color = row[12] || '';
        const ubicacion = row[13] || '';
        const fechaIngreso = row[113] || '';
        const fechaEgresoRaw = row[129] || '';
        const fechaEgreso = fechaEgresoRaw === 0 || fechaEgresoRaw === '0' ? '' : fechaEgresoRaw;
        const retira = row[128] || '';
        const tipoRaw = row[9] || '';
        const tipo = tipoVehiculoMap[String(tipoRaw).toUpperCase().trim()] || tipoRaw;
        const fotos = row[3] || '';
        const empresa = String(modelo).substring(0, 2);
        const interno2 = String(modelo).substring(Math.max(0, String(modelo).length - 3));

        let tiempoGuarda = '';
        let tiempoEstadia = '';

        if (chasis === 0 || chasis === '0' || chasis === '') {
            if (fechaIngreso && fechaIngreso !== 0) {
                const hoy = new Date();
                const ingreso = parseExcelDate(fechaIngreso);
                if (ingreso) {
                    tiempoGuarda = ((hoy - ingreso) / (1000 * 60 * 60 * 24 * 30)).toFixed(1);
                }
            }
        } else {
            if (fechaEgreso && fechaEgreso !== 0 && fechaIngreso && fechaIngreso !== 0) {
                const egreso = parseExcelDate(fechaEgreso);
                const ingreso = parseExcelDate(fechaIngreso);
                if (egreso && ingreso) {
                    tiempoEstadia = ((egreso - ingreso) / (1000 * 60 * 60 * 24 * 30)).toFixed(1);
                }
            }
        }

        return {
            cant: index + 1,
            cantidad: index + 1,
            compania: compania,
            siniestro: siniestro,
            chasis: chasis,
            vehiculo: vehiculo,
            patente: patente,
            interno: interno,
            color: color,
            ubicacion: ubicacion,
            fechaIngreso: formatExcelDate(fechaIngreso),
            fechaEgreso: formatExcelDate(fechaEgreso),
            ingresa: '',
            retira: retira,
            tipo: tipo,
            fotos: fotos,
            recuperador: '',
            tiempoGuarda: tiempoGuarda,
            tiempoEstadia: tiempoEstadia,
            empresa: empresa,
            interno2: interno2
        };
    });
}

function parseExcelDate(value) {
    if (!value) return null;
    if (value instanceof Date) return value;
    if (typeof value === 'number') {
        const epoch = new Date(1899, 11, 30);
        return new Date(epoch.getTime() + value * 86400000);
    }
    const parts = String(value).split('/');
    if (parts.length === 3) {
        const d = new Date(parts[2], parts[1] - 1, parts[0]);
        if (!isNaN(d.getTime())) return d;
    }
    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? null : parsed;
}

function formatExcelDate(value) {
    const date = parseExcelDate(value);
    if (!date) return value || '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return day + '/' + month + '/' + year;
}

function formatDateInput(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return day + '/' + month + '/' + year;
}

function renderBaseDatos(data) {
    let html = '';
    data.forEach(row => {
        html += '<tr>';
        html += '<td>' + row.cant + '</td>';
        html += '<td>' + row.compania + '</td>';
        html += '<td>' + row.siniestro + '</td>';
        html += '<td>' + row.chasis + '</td>';
        html += '<td>' + row.vehiculo + '</td>';
        html += '<td>' + row.patente + '</td>';
        html += '<td>' + row.interno + '</td>';
        html += '<td>' + row.color + '</td>';
        html += '<td>' + row.ubicacion + '</td>';
        html += '<td>' + row.fechaIngreso + '</td>';
        html += '<td>' + row.fechaEgreso + '</td>';
        html += '<td>' + row.ingresa + '</td>';
        html += '<td>' + row.retira + '</td>';
        html += '<td>' + row.tipo + '</td>';
        html += '<td>' + row.fotos + '</td>';
        html += '<td>' + row.recuperador + '</td>';
        html += '<td>' + row.tiempoGuarda + '</td>';
        html += '<td>' + row.tiempoEstadia + '</td>';
        html += '<td>' + row.empresa + '</td>';
        html += '<td>' + row.interno2 + '</td>';
        html += '</tr>';
    });
    if (data.length === 0) {
        html = '<tr class="empty-state"><td colspan="20">No hay datos para mostrar</td></tr>';
    }
    bdBody.innerHTML = html;
    bdTotal.textContent = data.length + ' registros';
}

function renderResultado(data) {
    const compania = filtroCompania.value;
    const tarifa = companiasTarifas.find(c => c.compania.toUpperCase() === compania.toUpperCase());

    let html = '';
    data.forEach(row => {
        let importe = '';
        let mv = '';
        let ma = '';

        if (tarifa) {
            const tipo = row.tipo;
            switch(tipo) {
                case 'Auto':
                    importe = tarifa.auto;
                    mv = tarifa.autoMoreno;
                    ma = tarifa.auto;
                    break;
                case '4x4':
                    importe = tarifa.cuatroXcuatro;
                    mv = tarifa.cuatroXcuatroMoreno;
                    ma = tarifa.cuatroXcuatro;
                    break;
                case 'Moto':
                    importe = tarifa.moto;
                    mv = tarifa.motoMoreno;
                    ma = tarifa.moto;
                    break;
                case 'Camión':
                    importe = tarifa.camion;
                    mv = tarifa.camionMoreno;
                    ma = tarifa.camion;
                    break;
                default:
                    importe = tarifa.auto;
                    mv = tarifa.autoMoreno;
                    ma = tarifa.auto;
            }
        }

        html += '<tr>';
        html += '<td>' + row.cant + '</td>';
        html += '<td>' + row.compania + '</td>';
        html += '<td>' + row.siniestro + '</td>';
        html += '<td>' + row.chasis + '</td>';
        html += '<td>' + row.vehiculo + '</td>';
        html += '<td>' + row.patente + '</td>';
        html += '<td>' + row.interno + '</td>';
        html += '<td>' + row.color + '</td>';
        html += '<td>' + row.ubicacion + '</td>';
        html += '<td>' + row.fechaIngreso + '</td>';
        html += '<td>' + row.fechaEgreso + '</td>';
        html += '<td>' + row.ingresa + '</td>';
        html += '<td>' + row.retira + '</td>';
        html += '<td>' + row.tipo + '</td>';
        html += '<td>' + row.fotos + '</td>';
        html += '<td>' + row.recuperador + '</td>';
        html += '<td>' + row.tiempoGuarda + '</td>';
        html += '<td>' + row.tiempoEstadia + '</td>';
        html += '<td>' + row.empresa + '</td>';
        html += '<td>' + row.interno2 + '</td>';
        html += '<td>' + importe + '</td>';
        html += '<td>' + mv + '</td>';
        html += '<td>' + ma + '</td>';
        html += '</tr>';
    });
    if (data.length === 0) {
        html = '<tr class="empty-state"><td colspan="23">No hay registros que coincidan con el filtro</td></tr>';
    }
    resultadoBody.innerHTML = html;
    resultadoTotal.textContent = data.length + ' registros';
}

function renderTiposVehiculo() {
    let html = '';
    tiposVehiculo.forEach((item) => {
        html += '<tr>';
        html += '<td>' + item.tipoVehiculo + '</td>';
        html += '<td>' + item.tipoFacturacion + '</td>';
        html += '</tr>';
    });
    tiposVehiculoBody.innerHTML = html;
    tiposTotal.textContent = tiposVehiculo.length + ' registros';
}

function renderCompanias() {
    let html = '';
    companiasTarifas.forEach((item) => {
        html += '<tr>';
        html += '<td>' + item.compania + '</td>';
        html += '<td>' + item.auto + '</td>';
        html += '<td>' + item.cuatroXcuatro + '</td>';
        html += '<td>' + item.utilitario + '</td>';
        html += '<td>' + item.moto + '</td>';
        html += '<td>' + item.camion + '</td>';
        html += '<td>' + item.razonSocial + '</td>';
        html += '<td>' + item.cuit + '</td>';
        html += '<td>' + item.direccion + '</td>';
        html += '<td>' + item.tipoCobro + '</td>';
        html += '<td>' + item.tc + '</td>';
        html += '<td>' + item.autoMoreno + '</td>';
        html += '<td>' + item.cuatroXcuatroMoreno + '</td>';
        html += '<td>' + item.utilitarioMoreno + '</td>';
        html += '<td>' + item.motoMoreno + '</td>';
        html += '<td>' + item.camionMoreno + '</td>';
        html += '</tr>';
    });
    companiasBody.innerHTML = html;
    companiasTotal.textContent = companiasTarifas.length + ' registros';
}

function agregarCompania(nuevaCompania) {
    companiasTarifas.push(nuevaCompania);
    saveToStorage(COMPANIAS_TARIFAS_STORAGE_KEY, companiasTarifas);
    renderCompanias();
    cargarCompanias();
}

function agregarTipoVehiculo(tipoOriginal, tipoFacturacion) {
    tipoVehiculoMap[tipoOriginal.toUpperCase()] = tipoFacturacion;
    tiposVehiculo = Object.entries(tipoVehiculoMap).map(([tipo, facturacion]) => ({
        tipoVehiculo: tipo,
        tipoFacturacion: facturacion
    }));
    saveToStorage(TIPO_VEHICULO_STORAGE_KEY, tipoVehiculoMap);
    renderTiposVehiculo();
}

renderTiposVehiculo();
renderCompanias();

const btnNuevaCompania = document.getElementById('btn-nueva-compania');
const modalNuevaCompania = document.getElementById('modal-nueva-compania');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');
const btnCancelarModal = document.getElementById('btn-cancelar-modal');
const formNuevaCompania = document.getElementById('form-nueva-compania');

btnNuevaCompania.addEventListener('click', () => {
    modalNuevaCompania.style.display = 'flex';
});

btnCerrarModal.addEventListener('click', () => {
    modalNuevaCompania.style.display = 'none';
});

btnCancelarModal.addEventListener('click', () => {
    modalNuevaCompania.style.display = 'none';
});

modalNuevaCompania.addEventListener('click', (e) => {
    if (e.target === modalNuevaCompania) {
        modalNuevaCompania.style.display = 'none';
    }
});

formNuevaCompania.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nuevaCompania = {
        compania: document.getElementById('nc-compania').value.trim(),
        razonSocial: document.getElementById('nc-razon-social').value.trim(),
        cuit: document.getElementById('nc-cuit').value.trim(),
        direccion: document.getElementById('nc-direccion').value.trim(),
        tipoCobro: document.getElementById('nc-tipo-cobro').value,
        tc: document.getElementById('nc-tc').value,
        auto: document.getElementById('nc-auto').value.trim(),
        cuatroXcuatro: document.getElementById('nc-cuatroXcuatro').value.trim(),
        utilitario: document.getElementById('nc-utilitario').value.trim(),
        moto: document.getElementById('nc-moto').value.trim(),
        camion: document.getElementById('nc-camion').value.trim(),
        autoMoreno: document.getElementById('nc-autoMoreno').value.trim(),
        cuatroXcuatroMoreno: document.getElementById('nc-cuatroXcuatroMoreno').value.trim(),
        utilitarioMoreno: document.getElementById('nc-utilitarioMoreno').value.trim(),
        motoMoreno: document.getElementById('nc-motoMoreno').value.trim(),
        camionMoreno: document.getElementById('nc-camionMoreno').value.trim()
    };

    if (!nuevaCompania.compania || !nuevaCompania.razonSocial || !nuevaCompania.cuit) {
        alert('Completá los campos obligatorios (*)');
        return;
    }

    const existe = companiasTarifas.find(c => c.compania.toUpperCase() === nuevaCompania.compania.toUpperCase());
    if (existe) {
        alert('Ya existe una compañía con ese nombre');
        return;
    }

    agregarCompania(nuevaCompania);
    
    formNuevaCompania.reset();
    modalNuevaCompania.style.display = 'none';
});

function exportarPDF() {
    if (datosFiltrados.length === 0) {
        alert('No hay datos para exportar');
        return;
    }

    const compania = filtroCompania.value;
    const tarifa = companiasTarifas.find(c => c.compania.toUpperCase() === compania.toUpperCase());

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('landscape', 'mm', 'a4');

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 10;
    let y = 10;

    doc.setFillColor(232, 240, 224);
    doc.rect(margin, y, pageWidth - margin * 2, 25, 'F');

    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('COMPAÑÍA', margin + 5, y + 6);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text(compania, margin + 5, y + 12);

    const cuitX = margin + 60;
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text('CUIT', cuitX, y + 6);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text(tarifa ? tarifa.cuit : '', cuitX, y + 12);

    const tipoCobroX = margin + 110;
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text('TIPO DE COBRO', tipoCobroX, y + 6);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text(tarifa ? tarifa.tipoCobro : '', tipoCobroX, y + 12);

    const direccionX = margin + 160;
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text('DIRECCIÓN', direccionX, y + 6);
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text(tarifa ? tarifa.direccion : '', direccionX, y + 12);

    y += 30;

    doc.setFillColor(232, 240, 224);
    doc.rect(margin, y, pageWidth - margin * 2, 8, 'F');
    doc.setFillColor(0, 176, 80);
    doc.rect(margin, y + 8, pageWidth - margin * 2, 8, 'F');

    doc.setFontSize(8);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Auto', margin + 5, y + 5);
    doc.text('4x4', margin + 25, y + 5);
    doc.text('Utilitario', margin + 45, y + 5);
    doc.text('Moto', margin + 75, y + 5);
    doc.text('Camión', margin + 95, y + 5);

    doc.setTextColor(255, 255, 255);
    doc.text(tarifa ? tarifa.auto : '', margin + 5, y + 13);
    doc.text(tarifa ? tarifa.cuatroXcuatro : '', margin + 25, y + 13);
    doc.text(tarifa ? tarifa.utilitario : '', margin + 45, y + 13);
    doc.text(tarifa ? tarifa.moto : '', margin + 75, y + 13);
    doc.text(tarifa ? tarifa.camion : '', margin + 95, y + 13);

    const tipoCobroCol = margin + 140;
    const mesAdelantadoCol = margin + 180;
    doc.setTextColor(0, 0, 0);
    doc.text('Tipo de Cobro', tipoCobroCol, y + 5);
    doc.text('Mes adelantado', mesAdelantadoCol, y + 5);
    doc.text(tarifa ? tarifa.tipoCobro : '', tipoCobroCol, y + 13);
    doc.text(filtroMesAdelantado.value || '', mesAdelantadoCol, y + 13);

    y += 22;

    doc.setFillColor(232, 240, 224);
    doc.rect(margin, y, pageWidth - margin * 2, 8, 'F');
    doc.setFontSize(9);
    doc.setFont(undefined, 'bold');
    doc.text('Total a Facturar', margin + 5, y + 6);

    y += 12;

    const tableColumns = [
        { header: 'CAI', dataKey: 'cant' },
        { header: 'SINIESTRO', dataKey: 'siniestro' },
        { header: 'CHASIS', dataKey: 'chasis' },
        { header: 'VEHICULO', dataKey: 'vehiculo' },
        { header: 'DOMINIO', dataKey: 'patente' },
        { header: 'INTERNO', dataKey: 'interno' },
        { header: 'INGRESO', dataKey: 'fechaIngreso' },
        { header: 'EGRESO', dataKey: 'fechaEgreso' },
        { header: 'MARIAN', dataKey: 'ubicacion' },
        { header: 'TIPO', dataKey: 'tipo' },
        { header: 'Importe', dataKey: 'importe' },
        { header: 'MV', dataKey: 'mv' },
        { header: 'MA', dataKey: 'ma' }
    ];

    const tableData = datosFiltrados.map(row => {
        let importe = '', mv = '', ma = '';
        if (tarifa) {
            switch(row.tipo) {
                case 'Auto': importe = tarifa.auto; mv = tarifa.autoMoreno; ma = tarifa.auto; break;
                case '4x4': importe = tarifa.cuatroXcuatro; mv = tarifa.cuatroXcuatroMoreno; ma = tarifa.cuatroXcuatro; break;
                case 'Moto': importe = tarifa.moto; mv = tarifa.motoMoreno; ma = tarifa.moto; break;
                case 'Camión': importe = tarifa.camion; mv = tarifa.camionMoreno; ma = tarifa.camion; break;
                default: importe = tarifa.auto; mv = tarifa.autoMoreno; ma = tarifa.auto;
            }
        }
        return {
            cant: row.cant,
            siniestro: row.siniestro,
            chasis: row.chasis,
            vehiculo: row.vehiculo,
            patente: row.patente,
            interno: row.interno,
            fechaIngreso: row.fechaIngreso,
            fechaEgreso: row.fechaEgreso,
            ubicacion: row.ubicacion,
            tipo: row.tipo,
            importe: importe,
            mv: mv,
            ma: ma
        };
    });

    doc.autoTable({
        startY: y,
        head: [tableColumns.map(col => col.header)],
        body: tableData.map(row => tableColumns.map(col => row[col.dataKey] || '')),
        theme: 'grid',
        styles: {
            fontSize: 7,
            cellPadding: 2,
            overflow: 'linebreak'
        },
        headStyles: {
            fillColor: [232, 240, 224],
            textColor: [0, 0, 0],
            fontStyle: 'bold',
            fontSize: 7
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245]
        },
        margin: { left: margin, right: margin }
    });

    doc.save('facturacion_' + compania + '.pdf');
}

function parsearMoneda(str) {
    return parseFloat(str.replace('$', '').replace(/\./g, ''));
}

function formatearMoneda(num) {
    return '$' + num.toLocaleString('es-AR');
}

function exportarExcel() {
    if (datosFiltrados.length === 0) {
        alert('No hay datos para exportar');
        return;
    }

    const compania = filtroCompania.value;
    const tarifa = companiasTarifas.find(c => c.compania.toUpperCase() === compania.toUpperCase());

    const wb = XLSX.utils.book_new();
    const wsData = [];

    const borderThin = {
        top: { style: 'thin', color: { rgb: '000000' } },
        bottom: { style: 'thin', color: { rgb: '000000' } },
        left: { style: 'thin', color: { rgb: '000000' } },
        right: { style: 'thin', color: { rgb: '000000' } }
    };

    const fillBeige = { fgColor: { rgb: 'F2F2D8' } };
    const fillPink = { fgColor: { rgb: 'F4B0B0' } };
    const fillGreen = { fgColor: { rgb: '00B050' } };
    const fillLightGreen = { fgColor: { rgb: 'E2EFDA' } };
    const fillLightPurple = { fgColor: { rgb: 'E4DFEC' } };
    const fillLightBlue = { fgColor: { rgb: 'DEEBF7' } };
    const fillWhite = { fgColor: { rgb: 'FFFFFF' } };

    function cell(v, opts = {}) {
        const c = { v };
        const s = {};
        if (opts.fill) s.fill = opts.fill;
        if (opts.border) s.border = opts.border;
        if (opts.font) s.font = { ...s.font, ...opts.font };
        if (opts.align) s.alignment = { ...s.alignment, ...opts.align };
        if (opts.numFmt) s.numFmt = opts.numFmt;
        if (Object.keys(s).length > 0) c.s = s;
        return c;
    }

    // Fila 1: Headers principales
    const row1 = [];
    row1.push(cell('COMPAÑÍA', { fill: fillBeige, border: borderThin, font: { bold: true }, align: { horizontal: 'center', vertical: 'center' } }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('CUIT', { fill: fillBeige, border: borderThin, font: { bold: true }, align: { horizontal: 'center', vertical: 'center' } }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('TIPO DE COBRO', { fill: fillBeige, border: borderThin, font: { bold: true }, align: { horizontal: 'center', vertical: 'center' } }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('DIRECCION', { fill: fillBeige, border: borderThin, font: { bold: true }, align: { horizontal: 'center', vertical: 'center' } }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    row1.push(cell('', { fill: fillBeige, border: borderThin }));
    wsData.push(row1);

    // Fila 2: Valores
    const row2 = [];
    row2.push(cell(compania, { fill: fillPink, border: borderThin, align: { horizontal: 'center', vertical: 'center' } }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell(tarifa ? tarifa.cuit : '', { fill: fillPink, border: borderThin, align: { horizontal: 'center', vertical: 'center' } }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell(tarifa ? tarifa.tipoCobro : '', { fill: fillPink, border: borderThin, align: { horizontal: 'center', vertical: 'center' } }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell(tarifa ? tarifa.direccion : '', { fill: fillPink, border: borderThin, align: { horizontal: 'center', vertical: 'center' } }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    row2.push(cell('', { fill: fillPink, border: borderThin }));
    wsData.push(row2);

    wsData.push([]);

    // Fila 3: Tipos de vehículo headers
    const row3 = [];
    row3.push(cell('Auto', { fill: fillWhite, border: borderThin, font: { bold: true }, align: { horizontal: 'center' } }));
    row3.push(cell('4x4', { fill: fillWhite, border: borderThin, font: { bold: true }, align: { horizontal: 'center' } }));
    row3.push(cell('Utilitario', { fill: fillWhite, border: borderThin, font: { bold: true }, align: { horizontal: 'center' } }));
    row3.push(cell('Moto', { fill: fillWhite, border: borderThin, font: { bold: true }, align: { horizontal: 'center' } }));
    row3.push(cell('Camion', { fill: fillWhite, border: borderThin, font: { bold: true }, align: { horizontal: 'center' } }));
    for (let i = 0; i < 3; i++) row3.push(cell('', { fill: fillWhite, border: borderThin }));
    row3.push(cell('Autos', { fill: fillGreen, border: borderThin, font: { bold: true, color: { rgb: 'FFFFFF' } }, align: { horizontal: 'center' } }));
    row3.push(cell('4x4', { fill: fillGreen, border: borderThin, font: { bold: true, color: { rgb: 'FFFFFF' } }, align: { horizontal: 'center' } }));
    row3.push(cell('Utilitario', { fill: fillGreen, border: borderThin, font: { bold: true, color: { rgb: 'FFFFFF' } }, align: { horizontal: 'center' } }));
    row3.push(cell('Moto', { fill: fillGreen, border: borderThin, font: { bold: true, color: { rgb: 'FFFFFF' } }, align: { horizontal: 'center' } }));
    row3.push(cell('Camion', { fill: fillGreen, border: borderThin, font: { bold: true, color: { rgb: 'FFFFFF' } }, align: { horizontal: 'center' } }));
    row3.push(cell('', { fill: fillWhite, border: borderThin }));
    row3.push(cell('', { fill: fillWhite, border: borderThin }));
    row3.push(cell('Tipo de Cobro', { fill: fillWhite, border: borderThin, font: { bold: true }, align: { horizontal: 'center' } }));
    wsData.push(row3);


    // Fila 4: Valores de tarifas (como números para fórmulas)
    const row4 = [];
    row4.push(cell(tarifa ? parseFloat(tarifa.auto.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.cuatroXcuatro.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.utilitario.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.moto.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.camion.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    for (let i = 0; i < 3; i++) row4.push(cell('', { fill: fillWhite, border: borderThin }));
    row4.push(cell(tarifa ? parseFloat(tarifa.autoMoreno.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.cuatroXcuatroMoreno.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.utilitarioMoreno.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.motoMoreno.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(tarifa ? parseFloat(tarifa.camionMoreno.replace('$', '').replace(/\./g, '')) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell('', { fill: fillWhite, border: borderThin }));
    row4.push(cell('', { fill: fillWhite, border: borderThin }));
    row4.push(cell(tarifa ? tarifa.tipoCobro : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    row4.push(cell(filtroMesAdelantado.value || '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    wsData.push(row4);


    wsData.push([]);
    wsData.push([]);


    // Fila 12: Headers de tabla
    const headers = ['CANT', 'SINIESTRO', 'CHASIS', 'VEHICULO', 'DOMINIO', 'INTERNO', 'COLOR', 'UBICACION', 'FECHA DE INGRESO', 'FECHA DE EGRESO', 'INGRESA', 'RETIRA', 'TIPO', 'Dias desde Ingreso', 'Dias Permanencia Parcial', 'Importe', 'MV', 'MA', 'Tipo', 'Tipo Aut'];
    const row12 = [];
    headers.forEach((h, idx) => {
        const isGreen = idx >= 15 && idx <= 18;
        row12.push(cell(h, {
            fill: isGreen ? fillLightGreen : fillWhite,
            border: borderThin,
            font: { bold: true },
            align: { horizontal: 'center', vertical: 'center' }
        }));
    });
    for (let i = headers.length; i < 34; i++) row12.push(cell('', { fill: fillWhite, border: borderThin }));
    wsData.push(row12);

    // Filas de datos con fórmulas
    datosFiltrados.forEach((row, idx) => {
        
        let importe = 0, mv = 0, ma = 0;
        let montoTipo = 0;
        if (tarifa) {
            switch(row.tipo) {
                case 'Auto': 
                    montoTipo = parsearMoneda(row.ubicacion != "MO" ? tarifa.auto : tarifa.autoMoreno); break;
                case '4x4': 
                    montoTipo = parsearMoneda(row.ubicacion != "MO" ? tarifa.cuatroXcuatro : tarifa.cuatroXcuatroMoreno); break;
                case 'Moto': 
                    montoTipo = parsearMoneda(row.ubicacion != "MO" ? tarifa.moto : tarifa.motoMoreno); break;
                case 'Camión': 
                    montoTipo = parsearMoneda(row.ubicacion != "MO" ? tarifa.camion : tarifa.camionMoreno); break;
                default: 
                    montoTipo = parsearMoneda(row.ubicacion != "MO" ? tarifa.auto : tarifa.autoMoreno); break;
            }
        }

        const fechaEgreso = parseExcelDate(row.fechaEgreso);
        const fechaIngreso = parseExcelDate(row.fechaIngreso);
        const hasta = parseExcelDate(filtroFinMes.value);

        let diasDesdeIngreso = fechaIngreso > parseExcelDate(filtroDesde.value) ? new Date(hasta - fechaIngreso).getDate() : '';
        let diasPermanenciaParcial = tarifa.tipoCobro.toLowerCase().includes("mes adelanto") ? '' : (row.fechaEgreso && fechaEgreso.getMonth() === hasta.getMonth() && fechaEgreso.getFullYear() === hasta.getFullYear() ? (31 - new Date(hasta - fechaEgreso).getDate()) : '');

        mv = row.siniestro != "" ? ( !row.fechaEgreso ? montoTipo : (montoTipo * Math.ceil((fechaEgreso?.getDate() / 31)))) : 0; 
        ma = fechaIngreso < parseExcelDate(filtroDesde.value) ? mv : montoTipo * Math.ceil(1 - (fechaIngreso?.getDate() / 31));

        importe = !row.fechaEgreso ? (
            diasDesdeIngreso !== '' ? (tarifa.tipoCobro.toLowerCase().includes('mes vencido') ? mv * Math.ceil(diasDesdeIngreso / 31) : mv + ma) : (tarifa.tipoCobro.toLowerCase().includes('mes vencido') ? mv : 0)
        ) : 0; 


        const dataRow = [];
        dataRow.push(cell(row.cant, { border: borderThin }));
        dataRow.push(cell(row.siniestro, { border: borderThin }));
        dataRow.push(cell(row.chasis, { border: borderThin }));
        dataRow.push(cell(row.vehiculo, { border: borderThin }));
        dataRow.push(cell(row.patente, { border: borderThin }));
        dataRow.push(cell(row.interno, { border: borderThin }));
        dataRow.push(cell(row.color, { border: borderThin }));
        dataRow.push(cell(row.ubicacion, { border: borderThin }));
        dataRow.push(cell(row.fechaIngreso, { border: borderThin }));
        dataRow.push(cell(row.fechaEgreso, { border: borderThin }));
        dataRow.push(cell(row.ingresa, { border: borderThin }));
        dataRow.push(cell(row.retira, { border: borderThin }));
        dataRow.push(cell(row.tipo, { border: borderThin }));
        dataRow.push(cell(diasDesdeIngreso, { border: borderThin }));
        dataRow.push(cell(diasPermanenciaParcial, { border: borderThin }));
        dataRow.push(cell(formatearMoneda(importe), { fill: fillLightGreen, border: borderThin, align: { horizontal: 'right' } }));
        dataRow.push(cell(formatearMoneda(mv), { fill: fillLightGreen, border: borderThin, align: { horizontal: 'right' } }));
        dataRow.push(cell(formatearMoneda(ma), { fill: fillLightGreen, border: borderThin, align: { horizontal: 'right' } }));
        dataRow.push(cell(formatearMoneda(montoTipo), { fill: fillLightGreen, border: borderThin, align: { horizontal: 'right' } }));
        dataRow.push(cell(row.tipo, { border: borderThin }));

        for (let i = 20; i < 34; i++) dataRow.push(cell('', { fill: fillWhite, border: borderThin }));
        wsData.push(dataRow);
    });

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    ws['!merges'] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 2 } },
        { s: { r: 0, c: 3 }, e: { r: 0, c: 5 } },
        { s: { r: 0, c: 7 }, e: { r: 0, c: 9 } },
        { s: { r: 0, c: 11 }, e: { r: 0, c: 14 } },
        { s: { r: 1, c: 0 }, e: { r: 1, c: 2 } },
        { s: { r: 1, c: 3 }, e: { r: 1, c: 5 } },
        { s: { r: 1, c: 7 }, e: { r: 1, c: 9 } },
        { s: { r: 1, c: 11 }, e: { r: 1, c: 14 } },
        { s: { r: 7, c: 24 }, e: { r: 7, c: 25 } }
    ];

    ws['!cols'] = [
        { wch: 6 }, { wch: 10 }, { wch: 14 }, { wch: 28 }, { wch: 12 },
        { wch: 8 }, { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 12 },
        { wch: 10 }, { wch: 10 }, { wch: 8 }, { wch: 14 }, { wch: 18 },
        { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 10 }
    ];

    ws['!rows'] = [];
    for (let i = 0; i < 12; i++) ws['!rows'].push({ hpx: 20 });

    XLSX.utils.book_append_sheet(wb, ws, 'Facturación');
    XLSX.writeFile(wb, 'facturacion_' + compania + '.xlsx');
}
