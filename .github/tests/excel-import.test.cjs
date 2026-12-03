const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const appPath = process.env.TF3040_APP_PATH || path.join(__dirname, '../../js/app.js');

function importSheet(clientNames) {
    const elements = new Map();
    const alerts = [];
    const exports = [];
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
        ['Dominio', 'Vehículo', 'Categoría', 'Cliente', 'Ingreso', 'Salida'],
        ...clientNames.map(client => ['NPB002', 'VW Suran', 'AUTO', client, '12/02/2026', ''])
    ];
    const context = vm.createContext({
        document: {
            getElementById: getElement,
            querySelectorAll: () => [],
            createElement: () => ({}),
            addEventListener() {}
        },
        localStorage: { getItem: () => null },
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
            writeFile: (workbook, name) => exports.push({ name, billingType: workbook.sheet.data[1][7].v })
        }
    });
    vm.runInContext(fs.readFileSync(appPath, 'utf8'), context);
    getElement('file-input').events.change({ target: { files: [{ name: 'input.xlsx' }] } });
    const selector = getElement('filtro-compania');
    return {
        options: selector.options.map(option => option.value),
        exportFor(company) {
            selector.value = company;
            getElement('btn-facturar').events.click();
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
