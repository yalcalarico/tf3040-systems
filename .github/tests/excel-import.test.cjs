const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const appPath = process.env.TF3040_APP_PATH || path.join(__dirname, '../../js/app.js');

function importSheet(clientNames, { captureInvoice = false, savedCompanies = [] } = {}) {
    const elements = new Map();
    const alerts = [];
    const exports = [];
    const invoices = [];
    const invoiceRates = [];
    const pdf = { texts: [] };
    class MockPdf {
        internal = { pageSize: { getWidth: () => 297 } };
        setFillColor() {}
        rect() {}
        setFontSize() {}
        setFont() {}
        setTextColor() {}
        text(value) { pdf.texts.push(value); }
        autoTable(table) { pdf.table = table; }
        save(name) { pdf.name = name; }
    }
    const getElement = id => {
        if (!elements.has(id)) {
            elements.set(id, {
                events: {},
                options: [],
                style: {},
                value: '',
                addEventListener(name, listener) { this.events[name] = listener; },
                appendChild(option) { this.options.push(option); },
                closest() { return { tHead: {} }; }
            });
        }
        return elements.get(id);
    };
    const rows = [
        ['Dominio', 'Vehículo', 'Categoría', 'Cliente', 'Ingreso', 'Salida', 'Dónde está', 'Siniestro'],
        ...clientNames.map(client => Array.isArray(client) ? client : ['NPB002', 'VW Suran', 'AUTO', client, '12/02/2026', ''])
    ];
    const context = vm.createContext({
        document: {
            getElementById: getElement,
            querySelectorAll: () => [],
            createElement: () => ({}),
            addEventListener() {}
        },
        window: { jspdf: { jsPDF: MockPdf } },
        localStorage: { getItem: key => key === 'tf3040_companias_tarifas' ? JSON.stringify(savedCompanies) : null },
        FileReader: class {
            readAsArrayBuffer() { this.onload({ target: { result: new ArrayBuffer(0) } }); }
        },
        alert: message => alerts.push(message),
        XLSX: {
            read: () => ({ SheetNames: ['input'], Sheets: { input: {} } }),
            utils: {
                sheet_to_json: () => rows,
                book_new: () => ({}),
                aoa_to_sheet: data => ({ data }),
                book_append_sheet(workbook, sheet) { workbook.sheet = sheet; }
            },
            writeFile(workbook, name) {
                exports.push({ name, billingType: workbook.sheet.data[1][7].v });
                if (captureInvoice) {
                    invoices.push(workbook.sheet.data.slice(8).map(row => row.slice(13, 19).map(cell => cell.v)));
                    invoiceRates.push(workbook.sheet.data[4].map(cell => cell.v));
                }
            }
        }
    });
    vm.runInContext(fs.readFileSync(appPath, 'utf8'), context);
    getElement('file-input').events.change({ target: { files: [{ name: 'input.xlsx' }] } });
    const selector = getElement('filtro-compania');
    function invoice(company, from = '', until = '') {
        selector.value = company;
        getElement('filtro-desde').value = from;
        getElement('filtro-fin-mes').value = until;
        getElement('btn-facturar').events.click();
    }
    return {
        previewFor(company, from, until) {
            invoice(company, from, until);
            return {
                total: getElement('resultado-importe-total').textContent,
                rows: getElement('resultado-body').innerHTML,
                exports: exports.length
            };
        },
        pdfFor(company, from, until) {
            invoice(company, from, until);
            pdf.texts = [];
            getElement('btn-export-pdf').events.click();
            return pdf;
        },
        invoices,
        invoiceRates,
        options: selector.options.map(option => option.value),
        exportFor(company, from, until) {
            invoice(company, from, until);
            getElement('btn-export-excel').events.click();
            return { alerts, exports };
        }
    };
}

test('matches imported company aliases inside longer names without case sensitivity', () => {
    const file = importSheet([
        'Aseguradora: Smg Smg CompaÃ±Ãa Argentina de Seguros',
        'LA HOLANDO La Holando Sudamericana CompaÃ±Ãa de Seguros S.A.',
        ' particular - chubb Chubb Seguros Argentina S.A. - cuenta principal'
    ]);

    assert.deepEqual(file.options, ['CHUBB', 'LA HOLANDO', 'SMG']);
    assert.deepEqual(file.exportFor('SMG'), {
        alerts: [],
        exports: [{ name: 'facturacion_SMG.xlsx', billingType: 'Mes adelantado' }]
    });
});

test('keeps exact clients and unmatched names on import', () => {
    const file = importSheet(['SMG', 'transito', 'SMG SMG COMPAÃ±Ã', 'Cliente desconocido']);

    assert.deepEqual(file.options, ['Cliente desconocido', 'PARTICULAR', 'SMG']);
    assert.deepEqual(file.exportFor('SMG'), {
        alerts: [],
        exports: [{ name: 'facturacion_SMG.xlsx', billingType: 'Mes adelantado' }]
    });
});

const billingRows = [
    ['AA123BB', 'VW Suran', 'AUTO', 'SMG', '11/27/2026', '', 'MO', '1001'],
    ['AB123CD', 'Fiat Uno', 'AUTO', 'SMG', '12/02/2026', '', '', '1002']
];

test('shows calculated row amounts and their total when Facturar is clicked', () => {
    const file = importSheet(billingRows);
    const preview = file.previewFor('SMG', '2026-12-01', '31/12/2026');

    assert.equal(preview.exports, 0);
    assert.equal(preview.total, 'Total facturado: $234.771');
    assert.match(preview.rows, /<td>\$79\.977<\/td><td>\$79\.977<\/td><td>\$79\.977<\/td>/);
    assert.match(preview.rows, /<td>\$154\.794<\/td><td>\$79\.977<\/td><td>\$79\.977<\/td>/);
    assert.equal(file.previewFor('SMG').total, 'Seleccioná el período para calcular el total.');
});

test('exports elapsed days and prorated amounts with the existing billing type', () => {
    const file = importSheet(billingRows, { captureInvoice: true });
    assert.deepEqual(file.exportFor('SMG', '2026-12-01', '31/12/2026'), {
        alerts: [],
        exports: [{ name: 'facturacion_SMG.xlsx', billingType: 'Mes adelantado' }]
    });
    assert.equal(JSON.stringify(file.invoices), JSON.stringify([[
        ['', '', '$79.977', '$79.977', '$79.977', '$79.977'],
        [29, '', '$154.794', '$79.977', '$79.977', '$79.977']
    ]]));
});

test('prints the same calculated amounts and total in the PDF', () => {
    const file = importSheet(billingRows);
    const pdf = file.pdfFor('SMG', '2026-12-01', '31/12/2026');

    assert.equal(pdf.name, 'facturacion_SMG.pdf');
    assert.ok(pdf.texts.includes('Total a Facturar'));
    assert.ok(pdf.texts.includes('$234.771'));
    assert.equal(JSON.stringify(pdf.table.head[0].slice(-3)), JSON.stringify(['Importe', 'MV', 'MA']));
    assert.equal(JSON.stringify(pdf.table.body.map(row => row.slice(-3))), JSON.stringify([
        ['$79.977', '$79.977', '$79.977'],
        ['$154.794', '$79.977', '$79.977']
    ]));

    const withoutDates = file.pdfFor('SMG');
    assert.ok(withoutDates.texts.includes('Seleccioná el período para calcular el total.'));
    assert.equal(JSON.stringify(withoutDates.table.body.map(row => row.slice(-3))), JSON.stringify([
        ['', '', ''], ['', '', '']
    ]));
});

test('prorates only MV at month end for mes vencido', () => {
    const file = importSheet([
        ['AB123CD', 'Fiat Uno', 'AUTO', 'CHUBB', '12/06/2026', '', '', '1002']
    ], { captureInvoice: true });

    assert.equal(file.previewFor('CHUBB', '2026-12-01', '31/12/2026').total, 'Total facturado: $64.498');
    assert.deepEqual(file.exportFor('CHUBB', '2026-12-01', '31/12/2026'), {
        alerts: [],
        exports: [{ name: 'facturacion_CHUBB.xlsx', billingType: 'Mes vencido' }]
    });
    assert.equal(JSON.stringify(file.invoices), JSON.stringify([[
        [25, '', '$64.498', '$79.977', '$79.977', '$79.977']
    ]]));
});

test('uses the current main tariffs despite saved Moreno prices and keeps the location', () => {
    const file = importSheet([billingRows[0]], {
        captureInvoice: true,
        savedCompanies: [{
            compania: 'SMG',
            autoMoreno: '$1',
            cuatroXcuatroMoreno: '$2',
            utilitarioMoreno: '',
            motoMoreno: '$4',
            camionMoreno: '$5'
        }]
    });

    const pdf = file.pdfFor('SMG', '2026-12-01', '31/12/2026');
    assert.equal(pdf.table.body[0][8], 'MO');
    assert.equal(pdf.table.body[0][10], '$79.977');
    assert.deepEqual(file.exportFor('SMG', '2026-12-01', '31/12/2026').alerts, []);
    const rates = [79977, 104267, 104267, 40103, 158693];
    assert.deepEqual(Array.from(file.invoiceRates[0].slice(0, 5)), rates);
    assert.deepEqual(Array.from(file.invoiceRates[0].slice(8, 13)), rates);
});
