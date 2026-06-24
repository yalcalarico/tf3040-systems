# tf3040 - Sistema de Facturación

Sistema de facturación para gestión de seguros y tarifas de compañías.

## Descripción

Aplicación web para la gestión y facturación de seguros vehiculares. Permite cargar bases de datos desde archivos Excel, filtrar por compañía y período, y exportar facturas en formato PDF y Excel.

## Características

- **Carga de datos**: Importación de archivos `.xlsx`, `.xls`, `.csv` mediante drag & drop o selector de archivos
- **Filtrado**: Filtrado por compañía y rango de fechas para facturación
- **Exportación**: Generación de facturas en PDF y Excel con formato profesional
- **Tablas estáticas**: Gestión de tipos de vehículo y tarifas de compañías
- **Persistencia local**: Datos de compañías y tarifas almacenados en localStorage
- **Gestión de compañías**: Agregar nuevas compañías con todos los datos de facturación

## Tecnologías

- HTML5, CSS3, JavaScript (Vanilla)
- [xlsx-js-style](https://github.com/SheetJS/sheetjs) - Procesamiento de archivos Excel
- [jsPDF](https://github.com/parallax/jsPDF) + [jspdf-autotable](https://github.com/simonbengtsson/jsPDF-AutoTable) - Generación de PDFs

## Uso

1. Abrir `index.html` en un navegador
2. Cargar un archivo Excel con la base de datos
3. Filtrar por compañía y fecha
4. Exportar la facturación en PDF o Excel

## Estructura

```
tf3040-systems/
├── index.html          # Punto de entrada
├── css/
│   └── styles.css      # Estilos
├── js/
│   └── app.js          # Lógica de la aplicación
└── assets/             # Recursos (reservado)
```

## Licencia

MIT
