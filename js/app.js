const TIPO_VEHICULO_STORAGE_KEY = 'tf3040_tipos_vehiculo_v2';
const COMPANIAS_TARIFAS_STORAGE_KEY = 'tf3040_companias_tarifas';

const tipoVehiculoMapDefault = {
    '4X4': '4x4',
    'AUTO': 'Auto',
    'CAMION': 'Camión',
    'CAMIÓN': 'Camión',
    'CAMIONETA': '4x4',
    'CHASIS C/CABINA': '4x4',
    'CHASIS S/CABINA': 'Auto',
    'FAMILIAR': 'Auto',
    'FURGON': 'Utilitario',
    'FURGÓN': 'Utilitario',
    'FURGONETA': '4x4',
    'MOTO': 'Moto',
    'MOTOCICLETA': 'Moto',
    'MOTONETA / SCOOTER': 'Moto',
    'MOTONETA/SCOOTER': 'Moto',
    'PICK UP': '4x4',
    'PICK-UP': '4x4',
    'PICK-UP CABINA DOBLE': '4x4',
    'PICK-UP CABINA SIMPLE': '4x4',
    'PICK-UP CABINA YMEDIA': '4x4',
    'RURAL 4/5 PUERTAS': '4x4',
    'RURAL 5 PUERTAS': 'Auto',
    'SCOOTER': 'Moto',
    'SEDAN 4 PUERTAS': 'Auto',
    'SEDAN 5 PUERTAS': 'Auto',
    'SEDAN 3 PUERTAS': 'Auto',
    'TODO TERRENO': '4x4',
    'TRACTOR DE CARRETERA': '4x4',
    'COUPE': 'Auto'
};

const datosCompaniaPendientes = {
    razonSocial: '', cuit: '', direccion: '', tipoCobro: '', tc: '',
    autoMoreno: '', cuatroXcuatroMoreno: '', utilitarioMoreno: '', motoMoreno: '', camionMoreno: ''
};

const companiasTarifasDefault = [
    { compania: 'ALLIANZ', auto: '$72.000', cuatroXcuatro: '$94.216', utilitario: '$94.216', moto: '$36.083', camion: '$130.824', razonSocial: 'Allianz Arg. Cia. De Seguros', cuit: '30-50003721-7', direccion: 'Av.Corrientes 299 Caba', tipoCobro: 'Mes adelantado', tc: 'MA', autoMoreno: '$39.600', cuatroXcuatroMoreno: '$51.700', utilitarioMoreno: '$51.700', motoMoreno: '$19.800', camionMoreno: '$72.000' },
    { compania: 'CHUBB', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Ace Seguro SA', cuit: '30-50001626-0', direccion: 'Av.L.N.Alem 855 Piso 19- CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'Berkley', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Berkley International Seguros SA', cuit: '30-50003578-8', direccion: 'Facturación:Mitre 699/ Rosario-Santa Fé// Oficina Bs.As: Carlos Pellegrini 1023 cp: 1009 CABA // hasta las 14 horas.', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'LA SEGUNDA', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'La Segunda Coop. LTDA de Seg. Grales.', cuit: '30-50001770-4', direccion: 'Facturación: Juan. M Rosas 957 - Rosario-Santa Fé, // Oficina Bs.As: Independencia 3977', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'LIBRA', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'LIBRA', cuit: '30-71233282-0', direccion: 'Oalzabal 1515 piso 11 depto 11', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'SANCOR', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Sancor', cuit: '30-50004946-0', direccion: 'Ruta Nac 34 KM 257 0, Sunchales, Santa Fe', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$65.604', cuatroXcuatroMoreno: '$85.289', utilitarioMoreno: '$85.289', motoMoreno: '$32.803', camionMoreno: '$130.100' },
    { compania: 'INTEGRITY', auto: '$69.900', cuatroXcuatro: '$90.800', utilitario: '$90.800', moto: '$34.900', camion: '$138.600', razonSocial: 'Integrity', cuit: '30-70496198-3', direccion: 'PASEO COLON AV. 357 Piso:- Dpto:- S:- T:- M:- Caba', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'MAPFRE FLOTA', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'MAPFRE Unidad de Servicios, S.A', cuit: '30-50000753-9', direccion: 'Alfrerez Bouchard 4191 1605 Munro', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'NACIÓN', auto: '$79.977', cuatroXcuatro: '$103.000', utilitario: '$103.000', moto: '$37.000', camion: '$136.500', razonSocial: 'Nación Seguros SA', cuit: '30-67856116-5', direccion: 'San Martín 913, 5°piso, CABA', tipoCobro: 'Mes adelantado', tc: 'MA', autoMoreno: '$57.047', cuatroXcuatroMoreno: '$74.164', utilitarioMoreno: '$74.164', motoMoreno: '$28.524', camionMoreno: '$114.094' },
    { compania: 'SMG', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'SMG Cia. Arg. de Seguros SA', cuit: '30-50003196-0', direccion: 'Av.Corrientes 1865, PB- CABA', tipoCobro: 'Mes adelantado', tc: 'MA', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'ORBIS', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Orbis Compañía de seguros SA.', cuit: '30-50005666-1', direccion: 'Yerbal 1200 (B1607AHH) Villa Adelina, Buenos Aires', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'GALICIA SEGUROS (Ex-SURA)', auto: '$60.287', cuatroXcuatro: '$97.305', utilitario: '$97.305', moto: '$33.845', camion: '$114.228', razonSocial: 'Seguros Sura SA', cuit: '30-50000012-7', direccion: 'Cecilia Grierson 255 1º - Edificio Madero Riverside - Pto Madero- CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$57.000', cuatroXcuatroMoreno: '$92.000', utilitarioMoreno: '$92.000', motoMoreno: '$32.000', camionMoreno: '$108.000' },
    { compania: 'BAJA - SURA', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Seguros Sura SA', cuit: '30-50000012-7', direccion: 'Cecilia Grierson 255 1º - Edificio Madero Riverside - Pto Madero- CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'IUNIGO', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'IUNIGO', cuit: '30-71180297-1', direccion: 'Av. Leandro N. Alem 621 - CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'GALENO (Directo)', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Galeno', cuit: '30-71439519-6', direccion: 'AV. Rawson de Delepiane, Elvira 150 Piso 1° - CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'SEGURCOOP', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Segurcoop', cuit: '30-500057277-7', direccion: '', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'Triunfo', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'TRIUNFO COOPERATIVA DE SEGUROS LIMITADA', cuit: '30-50006577-6', direccion: 'AV. Rawson de Delepiane, Elvira 150 Piso 1° - CABA', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'PRUDENCIA', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'Prudencia', cuit: '30-50004359-4', direccion: '25 DE MAYO 489 Piso:6 1002-CIUDAD AUTONOMA BUENOS AIRES', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'PROVIDENCIA', auto: '$79.977', cuatroXcuatro: '$104.267', utilitario: '$104.267', moto: '$40.103', camion: '$158.693', razonSocial: 'PROVIDENCIA', cuit: '30-67729047-8', direccion: '', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$69.800', cuatroXcuatroMoreno: '$91.000', utilitarioMoreno: '$91.000', motoMoreno: '$35.000', camionMoreno: '$138.500' },
    { compania: 'AUDATEX', auto: '$69.800', cuatroXcuatro: '$91.000', utilitario: '$91.000', moto: '$35.000', camion: '$138.500', ...datosCompaniaPendientes },
    { compania: 'LA HOLANDO', auto: '$75.147', cuatroXcuatro: '$104.246', utilitario: '$104.246', moto: '$40.103', camion: '$158.692', ...datosCompaniaPendientes },
    { compania: 'NG SOLUCIONES', auto: '$65.604', cuatroXcuatro: '$85.289', utilitario: '$85.289', moto: '$32.803', camion: '$130.100', razonSocial: 'NG SOLUCIONES', cuit: '', direccion: 'Ciudad Autonoma Buenos Aires', tipoCobro: 'Mes vencido', tc: 'MV', autoMoreno: '$65.604', cuatroXcuatroMoreno: '$85.289', utilitarioMoreno: '$85.289', motoMoreno: '$32.803', camionMoreno: '$130.100' },
    { compania: 'PARTICULAR', auto: '$85.100', cuatroXcuatro: '$85.289', utilitario: '$85.289', moto: '$32.803', camion: '$130.100', ...datosCompaniaPendientes },
    { compania: 'EVOLUCIÓN SEGUROS', auto: '$75.616', cuatroXcuatro: '$98.582', utilitario: '$98.582', moto: '$37.916', camion: '$150.040', ...datosCompaniaPendientes }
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

const tipoVehiculoMap = loadFromStorage(TIPO_VEHICULO_STORAGE_KEY, null) ?? {
    ...loadFromStorage('tf3040_tipos_vehiculo', {}),
    ...tipoVehiculoMapDefault
};
let tiposVehiculo = Object.entries(tipoVehiculoMap).map(([tipo, facturacion]) => ({
    tipoVehiculo: tipo,
    tipoFacturacion: facturacion
}));

const aliasCompanias = {
    'NACI?N': 'NACIÓN',
    'EVOLUCI?N SEGUROS': 'EVOLUCIÓN SEGUROS'
};

const clientesExcel = new Map([
    ['TRANSITO', 'PARTICULAR'],
    ['SMG SMG COMPAÃ±Ã', 'SMG'],
    ['ALEXIS FINOCCHI', 'PARTICULAR'],
    ['LICITACIONES', 'PARTICULAR'],
    ['ALLIANZ', 'ALLIANZ'],
    ['COMPRAS - 08', 'PARTICULAR'],
    ['TF 3040', 'PARTICULAR'],
    ['LA HOLANDO LA HOLANDO SUDAMERICANA COMPAÃ±Ã', 'LA HOLANDO'],
    ['PARTICULAR', 'PARTICULAR'],
    ['MOTORES 3 DE FEBRERO', 'PARTICULAR'],
    ['CHUBB CHUBB SEGUROS ARGENTINA S.A.', 'CHUBB'],
    ['INTEGRITY SEGUROS ARGENTINA', 'INTEGRITY'],
    ['AUDATEX AUDATEX ARGENTINA S.A.', 'AUDATEX'],
    ['LIBRA LIBRA COMPAÃ±Ã', 'LIBRA'],
    ['ORBIS ORBIS COMPAÃ±Ã', 'ORBIS'],
    ['ARCHIVO NS', 'NACIÓN'],
    ['GALENO GALENO SEGUROS S.A.', 'GALENO (Directo)'],
    ['PRUDENCIA PRUDENCIA COMPAÃ±Ã', 'PRUDENCIA'],
    ['SEGURCOOP', 'SEGURCOOP'],
    ['GALICIA', 'GALICIA SEGUROS (Ex-SURA)'],
    ['COMPRAS - 04', 'PARTICULAR']
]);

function claveCompania(nombre) {
    const clave = String(nombre).trim().toUpperCase();
    return aliasCompanias[clave] ?? clave;
}

const camposTarifaGeneral = ['auto', 'cuatroXcuatro', 'utilitario', 'moto', 'camion'];
const companiasConDatosPendientes = new Set(companiasTarifasDefault
    .filter(compania => !compania.tipoCobro)
    .map(compania => claveCompania(compania.compania)));
const companiasGuardadas = new Map(loadFromStorage(COMPANIAS_TARIFAS_STORAGE_KEY, [])
    .map(compania => [claveCompania(compania.compania), compania]));
const companiasTarifas = companiasTarifasDefault.map(compania => {
    const clave = claveCompania(compania.compania);
    const guardada = companiasGuardadas.get(clave);
    companiasGuardadas.delete(clave);
    if (!guardada) return { ...compania };

    const actualizada = { ...compania, ...guardada, compania: compania.compania };
    for (const campo of camposTarifaGeneral) {
        actualizada[campo] = compania[campo];
    }
    return actualizada;
}).concat([...companiasGuardadas.values()]);

function buscarTarifa(compania) {
    const clave = claveCompania(compania);
    return companiasTarifas.find(tarifa => claveCompania(tarifa.compania) === clave);
}

function resolverClienteExcel(valor) {
    const nombre = String(valor || '').trim();
    const clave = nombre.replace(/\s+/g, ' ').toUpperCase();
    const coincidenciaExacta = clientesExcel.get(clave) ?? buscarTarifa(clave)?.compania ?? aliasCompanias[clave];
    if (coincidenciaExacta !== undefined) return coincidenciaExacta;

    let aliasMasEspecifico = '';
    for (const alias of clientesExcel.keys()) {
        if (alias.length > aliasMasEspecifico.length && clave.includes(alias.toUpperCase())) {
            aliasMasEspecifico = alias;
        }
    }
    return clientesExcel.get(aliasMasEspecifico) ?? nombre;
}

const campoTarifaPorTipo = new Map([
    ['AUTO', 'auto'],
    ['4X4', 'cuatroXcuatro'],
    ['UTILITARIO', 'utilitario'],
    ['MOTO', 'moto'],
    ['CAMIÓN', 'camion']
]);

function tarifasPorVehiculo(tarifa, tipo) {
    const campo = campoTarifaPorTipo.get(String(tipo).trim().toUpperCase()) ?? 'auto';
    return { general: tarifa?.[campo] ?? '', moreno: tarifa?.[campo + 'Moreno'] ?? '' };
}

let baseDatosProcesada = [];
let formatoExcelNuevo = false;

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
const resultadoImporteTotal = document.getElementById('resultado-importe-total');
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
    baseDatosProcesada = [];
    datosFiltrados = [];
    formatoExcelNuevo = false;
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

        const mesAdelantado = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 1);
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
                        String(row.estado || row.fotos || '').toLowerCase().includes('en guarda')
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
        const workbook = XLSX.read(data, { type: 'array', raw: true });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1, blankrows: false });

        if (jsonData.length === 0) return;

        const columnas = new Map();
        jsonData[0].forEach((encabezado, indice) => {
            const clave = normalizarEncabezadoExcel(encabezado);
            if (clave && !columnas.has(clave)) columnas.set(clave, indice);
        });
        const nuevoFormato = ['dominio', 'categoria', 'cliente', 'ingreso', 'salida']
            .filter(encabezado => columnas.has(encabezado)).length >= 3;
        if (nuevoFormato) {
            const requeridas = ['Dominio', 'Vehículo', 'Categoría', 'Cliente', 'Ingreso', 'Salida'];
            const faltantes = requeridas.filter(nombre => !columnas.has(normalizarEncabezadoExcel(nombre)));
            if (faltantes.length > 0) {
                alert('Faltan columnas en el Excel nuevo: ' + faltantes.join(', '));
                fileInput.value = '';
                return;
            }
        }

        const filas = jsonData.slice(1).filter(row => row.some(cell => cell != null && cell !== ''));
        baseDatosProcesada = procesarBaseDatos(filas, columnas, nuevoFormato);
        formatoExcelNuevo = nuevoFormato;
        datosFiltrados = [];

        fileName.textContent = file.name;
        fileRows.textContent = baseDatosProcesada.length + ' registros encontrados';
        uploadZone.style.display = 'none';
        uploadInfo.style.display = 'flex';
        cardBaseDatos.style.display = 'block';
        cardFiltrar.style.display = 'block';
        cardResultado.style.display = 'none';
        bdTableContainer.style.display = 'block';
        btnToggleBd.textContent = '−';
        renderBaseDatos(baseDatosProcesada);
        cargarCompanias();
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

const encabezadosMalCodificados = new Map([
    ['nâ°', 'n°'],
    ['cã³digo', 'codigo'],
    ['vehã', 'vehiculo'],
    ['vehã\u00adculo', 'vehiculo'],
    ['aã±o', 'ano'],
    ['dã³nde estã¡', 'donde esta'],
    ['dã', 'dias'],
    ['dã\u00adas', 'dias'],
    ['tarifa por dã', 'tarifa por dia'],
    ['tarifa por dã\u00ada', 'tarifa por dia']
]);

function normalizarEncabezadoExcel(valor) {
    const nombre = String(valor ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
    return encabezadosMalCodificados.get(nombre) ?? nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const camposExcelNuevo = {
    numero: 'n°',
    interno: 'codigo',
    patente: 'dominio',
    vehiculo: 'vehiculo',
    categoria: 'categoria',
    anio: 'ano',
    color: 'color',
    chasis: 'chasis',
    motor: 'motor',
    estado: 'estado',
    ubicacion: 'donde esta',
    clienteOriginal: 'cliente',
    siniestro: 'siniestro',
    diasOrigen: 'dias',
    tarifaDiaOrigen: 'tarifa por dia',
    importeOrigen: 'importe',
    fechaIngreso: 'ingreso',
    fechaEgreso: 'salida',
    alta: 'alta',
    alistamiento: 'alistamiento'
};

function procesarBaseDatos(filas, columnas, nuevoFormato) {
    const posiciones = nuevoFormato
        ? Object.entries(camposExcelNuevo).map(([campo, encabezado]) => [campo, columnas.get(encabezado)])
        : Object.entries({
            patente: 0, interno: 1, clienteOriginal: columnas.get('cliente') ?? 2,
            fotos: 3, siniestro: 5, marca: 6, modelo: 7, categoria: 9,
            chasis: 11, color: 12, ubicacion: 13, fechaIngreso: 113, retira: 128, fechaEgreso: 129
        });

    return filas.map((fila, index) => {
        const datos = Object.fromEntries(posiciones.map(([campo, posicion]) => [campo, fila[posicion] ?? '']));
        const salida = datos.fechaEgreso === '0' ? '' : datos.fechaEgreso || '';
        const ingreso = parseExcelDate(datos.fechaIngreso, nuevoFormato);
        const egreso = parseExcelDate(salida, nuevoFormato);
        const tipo = tipoVehiculoMap[String(datos.categoria).trim().toUpperCase()] || datos.categoria;

        const registro = {
            ...datos,
            cant: index + 1,
            compania: resolverClienteExcel(datos.clienteOriginal),
            siniestro: datos.siniestro || '0',
            chasis: datos.chasis || '',
            fechaIngreso: ingreso ? formatDateInput(ingreso) : datos.fechaIngreso || '',
            fechaEgreso: egreso ? formatDateInput(egreso) : salida,
            ingresa: '',
            retira: datos.retira || '',
            tipo
        };

        if (nuevoFormato) {
            const alta = parseExcelDate(datos.alta, true);
            if (alta) {
                const hora = String(alta.getHours()).padStart(2, '0');
                const minuto = String(alta.getMinutes()).padStart(2, '0');
                registro.alta = formatDateInput(alta) + ' ' + hora + ':' + minuto;
            }
            return registro;
        }

        const modelo = String(datos.modelo);
        registro.vehiculo = (datos.marca + ' ' + modelo).trim();
        registro.empresa = modelo.substring(0, 2);
        registro.interno2 = modelo.slice(-3);
        registro.recuperador = '';
        if (ingreso) {
            const mesEnMilisegundos = 30 * 86400000;
            if (!registro.chasis || registro.chasis === '0') {
                registro.tiempoGuarda = ((new Date() - ingreso) / mesEnMilisegundos).toFixed(1);
            } else if (egreso) {
                registro.tiempoEstadia = ((egreso - ingreso) / mesEnMilisegundos).toFixed(1);
            }
        }
        return registro;
    });
}

function parseExcelDate(valor, mesPrimero = false) {
    if (!valor || valor === '0') return null;
    if (valor instanceof Date) return Number.isNaN(valor.getTime()) ? null : valor;

    const texto = String(valor).trim();
    if (typeof valor === 'number' || /^\d{5,7}(?:\.\d+)?$/.test(texto)) {
        const serial = Number(valor);
        if (!Number.isFinite(serial) || serial <= 0 || serial > 2958465) return null;
        const utc = new Date(Date.UTC(1899, 11, 30) + Math.round(serial * 86400000));
        return new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate(),
            utc.getUTCHours(), utc.getUTCMinutes(), utc.getUTCSeconds());
    }

    const partes = /^(\d{1,2})\/(\d{1,2})\/(\d{4}|\d{2})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?$/i.exec(texto);
    if (partes) {
        const [, primero, segundo, anioTexto, hora = '0', minuto = '0', segundoHora = '0', meridiano] = partes;
        const anio = Number(anioTexto) + (anioTexto.length === 2 ? 2000 : 0);
        const mes = Number(mesPrimero ? primero : segundo);
        const dia = Number(mesPrimero ? segundo : primero);
        let horas = Number(hora);
        if (meridiano) {
            if (horas < 1 || horas > 12) return null;
            horas = horas % 12 + (meridiano.toUpperCase() === 'PM' ? 12 : 0);
        }
        if (horas > 23 || Number(minuto) > 59 || Number(segundoHora) > 59) return null;
        const fecha = new Date(anio, mes - 1, dia, horas, Number(minuto), Number(segundoHora));
        return fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia ? fecha : null;
    }

    const fecha = new Date(/^\d{4}-\d{2}-\d{2}$/.test(texto) ? texto + 'T00:00:00' : texto);
    return Number.isNaN(fecha.getTime()) ? null : fecha;
}

function formatDateInput(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return day + '/' + month + '/' + year;
}

const columnasVistaAnterior = [
    ['Cant', 'cant'], ['Compañía', 'compania'], ['Siniestro', 'siniestro'], ['Chasis', 'chasis'],
    ['Vehículo', 'vehiculo'], ['Patente', 'patente'], ['Interno', 'interno'], ['Color', 'color'],
    ['Ubicación', 'ubicacion'], ['Fecha de ingreso', 'fechaIngreso'], ['Fecha de egreso', 'fechaEgreso'],
    ['Ingresa', 'ingresa'], ['Retira', 'retira'], ['Tipo', 'tipo'], ['Fotos', 'fotos'],
    ['Recuperador', 'recuperador'], ['Tiempo de guarda', 'tiempoGuarda'], ['Tiempo de estadía', 'tiempoEstadia'],
    ['Empresa', 'empresa'], ['Interno_2', 'interno2']
];

const columnasVistaNueva = [
    ['N.°', 'numero'], ['Código', 'interno'], ['Dominio', 'patente'], ['Vehículo', 'vehiculo'],
    ['Categoría de origen', 'categoria'], ['Tipo de facturación', 'tipo'], ['Año', 'anio'],
    ['Color', 'color'], ['Chasis', 'chasis'], ['Motor', 'motor'], ['Estado', 'estado'],
    ['Ubicación', 'ubicacion'], ['Cliente de origen', 'clienteOriginal'], ['Compañía', 'compania'],
    ['Siniestro', 'siniestro'], ['Días de origen', 'diasOrigen'], ['Tarifa diaria de origen', 'tarifaDiaOrigen'],
    ['Importe de origen', 'importeOrigen'], ['Ingreso', 'fechaIngreso'], ['Salida', 'fechaEgreso'],
    ['Alta', 'alta'], ['Alistamiento', 'alistamiento']
];

function renderTablaVehiculos(cuerpo, filas, columnas, mensajeVacio) {
    const encabezado = cuerpo.closest('table').tHead;
    encabezado.innerHTML = '<tr>' + columnas.map(([titulo]) => '<th scope="col">' + titulo + '</th>').join('') + '</tr>';
    if (filas.length === 0) {
        cuerpo.innerHTML = '<tr class="empty-state"><td colspan="' + columnas.length + '">' + mensajeVacio + '</td></tr>';
        return;
    }

    cuerpo.innerHTML = filas.map(fila => {
        const celdas = columnas.map(([, campo]) => {
            if (campo === 'compania' && (!fila.compania || !buscarTarifa(fila.compania))) {
                return '<td>??????????????</td>';
            }
            const valor = String(fila[campo] ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return '<td>' + valor + '</td>';
        });
        return '<tr>' + celdas.join('') + '</tr>';
    }).join('');
}

function renderBaseDatos(data) {
    const columnas = formatoExcelNuevo ? columnasVistaNueva : columnasVistaAnterior;
    renderTablaVehiculos(bdBody, data, columnas, 'No hay datos para mostrar');
    bdTotal.textContent = data.length + ' registros';
}

function calcularResumenFacturacion(data, tarifa, desde, hasta) {
    if (data.length === 0) return { filas: data, total: formatearMoneda(0) };

    if (!desde || !hasta) {
        return { filas: data, aviso: 'Seleccioná el período para calcular el total.' };
    }

    const montos = data.map(row => montoFacturacionFila(row, tarifa));
    if (!tarifa?.tipoCobro || montos.some(monto => !Number.isFinite(monto))) {
        return { filas: data, aviso: 'Revisá el tipo de cobro y las tarifas antes de calcular el total.' };
    }

    const calculos = data.map((row, index) => calcularFacturacionFila(row, montos[index], tarifa.tipoCobro, desde, hasta));
    const suma = calculos.reduce((acumulado, fila) => acumulado + fila.importe, 0);
    if (!Number.isFinite(suma) || calculos.some(({ mv, ma }) => !Number.isFinite(mv) || !Number.isFinite(ma))) {
        return { filas: data, aviso: 'Revisá las fechas de los registros antes de calcular el total.' };
    }

    const filas = data.map((row, index) => {
        const { importe, mv, ma } = calculos[index];
        return { ...row, importe: formatearMoneda(importe), mv: formatearMoneda(mv), ma: formatearMoneda(ma) };
    });
    return { filas, total: formatearMoneda(suma) };
}

function renderResultado(data) {
    const { filas, total, aviso } = calcularResumenFacturacion(
        data, buscarTarifa(filtroCompania.value), parseExcelDate(filtroDesde.value), parseExcelDate(filtroFinMes.value)
    );
    resultadoImporteTotal.textContent = aviso ?? 'Total facturado: ' + total;
    const columnas = formatoExcelNuevo ? columnasVistaNueva : columnasVistaAnterior;
    renderTablaVehiculos(resultadoBody, filas, [...columnas, ['Importe', 'importe'], ['MV', 'mv'], ['MA', 'ma']],
        'No hay registros que coincidan con el filtro');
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
    companiasTarifas.forEach((item, indice) => {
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
        html += '<td>';
        if (companiasConDatosPendientes.has(claveCompania(item.compania))) {
            const etiqueta = item.tipoCobro ? 'Editar datos' : 'Completar datos';
            html += '<button type="button" class="btn btn-secondary" data-editar-compania="' + indice + '">' + etiqueta + '</button>';
        }
        html += '</td>';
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
const tituloModalCompania = document.getElementById('titulo-modal-compania');
const camposFijosCompania = ['compania', ...camposTarifaGeneral];
const camposOpcionalesAlEditar = [
    'razonSocial', 'cuit', ...camposTarifaGeneral.map(campo => campo + 'Moreno')
];
const sufijosCamposCompania = { razonSocial: 'razon-social', tipoCobro: 'tipo-cobro' };
let companiaEnEdicion = null;

function abrirFormularioCompania(compania = null) {
    companiaEnEdicion = compania;
    formNuevaCompania.reset();
    tituloModalCompania.textContent = compania ? 'Datos de ' + compania.compania : 'Nueva Compañía';

    for (const campo of [...camposFijosCompania, ...Object.keys(datosCompaniaPendientes)]) {
        const input = document.getElementById('nc-' + (sufijosCamposCompania[campo] ?? campo));
        if (camposFijosCompania.includes(campo)) input.readOnly = Boolean(compania);
        if (camposOpcionalesAlEditar.includes(campo)) {
            input.required = !compania;
            const label = input.labels[0];
            const nombre = label.textContent.replace(/ \*$/, '');
            label.textContent = input.required ? nombre + ' *' : nombre;
        }
        if (compania) input.value = compania[campo] ?? '';
    }
    modalNuevaCompania.style.display = 'flex';
}

btnNuevaCompania.addEventListener('click', () => abrirFormularioCompania());

companiasBody.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-editar-compania]');
    if (boton) abrirFormularioCompania(companiasTarifas[Number(boton.dataset.editarCompania)]);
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

    if (!nuevaCompania.compania || !nuevaCompania.tipoCobro || !nuevaCompania.tc ||
        (!companiaEnEdicion && (!nuevaCompania.razonSocial || !nuevaCompania.cuit))) {
        alert('Completá los campos obligatorios (*)');
        return;
    }

    const existe = buscarTarifa(nuevaCompania.compania);
    if (existe && existe !== companiaEnEdicion) {
        alert('Ya existe una compañía con ese nombre');
        return;
    }

    if (companiaEnEdicion) {
        Object.assign(companiaEnEdicion, nuevaCompania);
        saveToStorage(COMPANIAS_TARIFAS_STORAGE_KEY, companiasTarifas);
        renderCompanias();
    } else {
        agregarCompania(nuevaCompania);
    }
    
    formNuevaCompania.reset();
    modalNuevaCompania.style.display = 'none';
});

function exportarPDF() {
    if (datosFiltrados.length === 0) {
        alert('No hay datos para exportar');
        return;
    }

    const compania = filtroCompania.value;
    const tarifa = buscarTarifa(compania);
    const { filas, total, aviso } = calcularResumenFacturacion(
        datosFiltrados, tarifa, parseExcelDate(filtroDesde.value), parseExcelDate(filtroFinMes.value)
    );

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
    doc.text(aviso ?? total, pageWidth - margin - 5, y + 6, { align: 'right' });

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

    doc.autoTable({
        startY: y,
        head: [tableColumns.map(col => col.header)],
        body: filas.map(row => tableColumns.map(col => row[col.dataKey] || '')),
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

function montoFacturacionFila(row, tarifa) {
    const { general, moreno } = tarifasPorVehiculo(tarifa, row.tipo);
    return parsearMoneda(row.ubicacion === 'MO' ? moreno : general);
}

function calcularFacturacionFila(row, montoTipo, tipoCobro, desde, hasta, registrar) {
    tipoCobro = tipoCobro.toLowerCase();
    const fechaEgreso = parseExcelDate(row.fechaEgreso);
    const fechaIngreso = parseExcelDate(row.fechaIngreso);
    registrar?.('fechaIngreso:', fechaIngreso, 'filtroDesde:', desde, 'hasta:', hasta, 'fechaEgreso:', fechaEgreso);
    const ingresoPosteriorAlInicio = fechaIngreso > desde;
    const diaUTC = fecha => Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
    const diasDesdeIngreso = ingresoPosteriorAlInicio && hasta ? (diaUTC(hasta) - diaUTC(fechaIngreso)) / 86400000 : '';
    const diasPermanenciaParcial = tipoCobro.includes("mes adelanto") ? '' : (row.fechaEgreso && fechaEgreso.getMonth() === hasta.getMonth() && fechaEgreso.getFullYear() === hasta.getFullYear() ? (31 - new Date(hasta - fechaEgreso).getDate()) : '');

    registrar?.('diasDesdeIngreso:', diasDesdeIngreso, 'diasPermanenciaParcial:', diasPermanenciaParcial);
    const mv = row.siniestro != "" ? ( !row.fechaEgreso ? montoTipo : (montoTipo * Math.ceil((fechaEgreso?.getDate() / 31)))) : 0;
    const ma = fechaIngreso < desde ? mv : montoTipo * Math.ceil(1 - (fechaIngreso?.getDate() / 31));

    const mvProrrateado = diasDesdeIngreso === '' ? mv : Math.round(mv * diasDesdeIngreso / 31);
    const importe = row.fechaEgreso ? 0
        : tipoCobro.includes('mes vencido') ? mvProrrateado
        : ingresoPosteriorAlInicio ? mvProrrateado + ma : ma;

    registrar?.('importe:', importe, 'mv:', mv, 'ma:', ma, 'montoTipo:', montoTipo, 'aaa', mvProrrateado, 'bbb', mvProrrateado + ma, 'ccc', mv, 'ddd', ma);
    return { importe, mv, ma, diasDesdeIngreso, diasPermanenciaParcial };
}

function exportarExcel() {
    if (datosFiltrados.length === 0) {
        alert('No hay datos para exportar');
        return;
    }

    const compania = filtroCompania.value;
    const tarifa = buscarTarifa(compania);
    if (!tarifa?.tipoCobro) {
        alert('Configurá el tipo de cobro de ' + compania + ' en Compañías y Tarifas antes de exportar a Excel.');
        return;
    }
    const montosPorFila = datosFiltrados.map(row => montoFacturacionFila(row, tarifa));
    if (montosPorFila.some(monto => !Number.isFinite(monto))) {
        alert('Revisá las tarifas de ' + compania + ', incluidas las de Moreno si hay vehículos con ubicación MO.');
        return;
    }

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
    for (const campo of camposTarifaGeneral) {
        const valor = tarifa[campo + 'Moreno'];
        row4.push(cell(valor ? parsearMoneda(valor) : '', { fill: fillWhite, border: borderThin, align: { horizontal: 'center' } }));
    }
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
        
        const montoTipo = montosPorFila[idx];
        const { importe, mv, ma, diasDesdeIngreso, diasPermanenciaParcial } = calcularFacturacionFila(
            row, montoTipo, tarifa.tipoCobro, parseExcelDate(filtroDesde.value), parseExcelDate(filtroFinMes.value),
            (...args) => console.log(...args)
        );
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
