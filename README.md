# Burger Express — Panel de Domicilios

Panel de gestión de pedidos para domicilios, con integración WhatsApp + Baserow.

## Setup rápido

```bash
npm install
npm run dev
```

## Conectar Baserow

En `src/App.jsx`, cambia estas 3 variables:

```js
const BASEROW_TABLE_ID = 'TU_TABLE_ID'
const BASEROW_TOKEN    = 'TU_TOKEN'
const USE_MOCK         = false   // <- activa la conexión real
```

## Estructura de la tabla en Baserow

| Campo           | Tipo          |
|-----------------|---------------|
| field_cliente   | Text          |
| field_items     | Long text     |
| field_total     | Number        |
| field_pago      | Single select |
| field_estado    | Single select |
| field_direccion | Text          |
| field_hora      | Date          |

### Opciones de field_estado
- Nuevo
- En preparación
- En camino
- Entregado

### Opciones de field_pago
- Nequi
- Daviplata
- Efectivo

## Deploy GitHub Pages

```bash
npm run build
# sube la carpeta dist/ a tu repo y activa GitHub Pages desde /dist
```
