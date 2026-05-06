export const productosMock = [
  { id: 1,  sku: 'SKU-0001', nombre: 'Martillo de carpintero',     descripcion: 'Acero forjado, mango de madera, 16oz', categoria: 'Herramientas manuales',    precio: 25.50,  stock: 40,  proveedor: 'Stanley Peru', ubicacion: 'Pasillo A-1' },
  { id: 2,  sku: 'SKU-0002', nombre: 'Taladro inalambrico 18V',    descripcion: 'Percutor con 2 baterias y maletin',    categoria: 'Herramientas electricas',   precio: 320.00, stock: 12,  proveedor: 'Bosch',        ubicacion: 'Pasillo B-3' },
  { id: 3,  sku: 'SKU-0003', nombre: 'Caja tornillos 3mm x100',    descripcion: 'Tornillos zincados Phillips',          categoria: 'Ferreteria',                precio: 8.90,   stock: 200, proveedor: 'Famesa',       ubicacion: 'Pasillo C-2' },
  { id: 4,  sku: 'SKU-0004', nombre: 'Cinta metrica 5m',           descripcion: 'Con freno y clip de cinturon',         categoria: 'Medicion',                  precio: 12.00,  stock: 75,  proveedor: 'Truper',       ubicacion: 'Pasillo A-2' },
  { id: 5,  sku: 'SKU-0005', nombre: 'Llave Stilson 14"',          descripcion: 'Para tuberia de hierro fundido',       categoria: 'Herramientas manuales',     precio: 55.00,  stock: 25,  proveedor: 'Stanley Peru', ubicacion: 'Pasillo A-1' },
  { id: 6,  sku: 'SKU-0006', nombre: 'Pintura latex blanca 1gal',  descripcion: 'Acabado mate, alto rendimiento',       categoria: 'Pinturas',                  precio: 78.00,  stock: 60,  proveedor: 'CPP',          ubicacion: 'Pasillo D-1' },
  { id: 7,  sku: 'SKU-0007', nombre: 'Casco de seguridad amarillo', descripcion: 'Tipo I, suspension de 6 puntos',      categoria: 'Seguridad industrial',      precio: 35.00,  stock: 100, proveedor: 'Steelpro',     ubicacion: 'Pasillo E-1' },
  { id: 8,  sku: 'SKU-0008', nombre: 'Guantes de nitrilo (par)',   descripcion: 'Recubiertos, resistentes al corte',    categoria: 'Seguridad industrial',      precio: 6.50,   stock: 300, proveedor: 'Steelpro',     ubicacion: 'Pasillo E-1' },
  { id: 9,  sku: 'SKU-0009', nombre: 'Cable THW 14 AWG (m)',       descripcion: 'Cobre puro, 600V',                     categoria: 'Electrico',                 precio: 1.80,   stock: 500, proveedor: 'Indeco',       ubicacion: 'Pasillo F-2' },
  { id: 10, sku: 'SKU-0010', nombre: 'Foco LED 9W',                descripcion: 'Luz blanca, rosca E27, 6500K',         categoria: 'Electrico',                 precio: 5.50,   stock: 250, proveedor: 'Philips',      ubicacion: 'Pasillo F-1' },
  { id: 11, sku: 'SKU-0011', nombre: 'Disco de corte 4.5"',        descripcion: 'Para metal, alto rendimiento',         categoria: 'Herramientas electricas',   precio: 4.20,   stock: 180, proveedor: 'Bosch',        ubicacion: 'Pasillo B-2' },
  { id: 12, sku: 'SKU-0012', nombre: 'Sierra circular 7-1/4"',     descripcion: 'Motor 1500W, base de aluminio',        categoria: 'Herramientas electricas',   precio: 410.00, stock: 8,   proveedor: 'DeWalt',       ubicacion: 'Pasillo B-3' },
  { id: 13, sku: 'SKU-0013', nombre: 'Cinta aislante negra',       descripcion: 'PVC, 18mm x 20m',                      categoria: 'Electrico',                 precio: 2.50,   stock: 0,   proveedor: '3M',           ubicacion: 'Pasillo F-1' },
  { id: 14, sku: 'SKU-0014', nombre: 'Lijadora orbital',           descripcion: 'Velocidad variable 2.4A',              categoria: 'Herramientas electricas',   precio: 185.00, stock: 15,  proveedor: 'Makita',       ubicacion: 'Pasillo B-3' },
  { id: 15, sku: 'SKU-0015', nombre: 'Brocha 3"',                  descripcion: 'Cerda natural para latex y aceite',    categoria: 'Pinturas',                  precio: 9.50,   stock: 90,  proveedor: 'Truper',       ubicacion: 'Pasillo D-2' },
  { id: 16, sku: 'SKU-0016', nombre: 'Llave inglesa 12"',          descripcion: 'Cromo vanadio, mordaza ajustable',     categoria: 'Herramientas manuales',     precio: 38.00,  stock: 35,  proveedor: 'Stanley Peru', ubicacion: 'Pasillo A-1' },
  { id: 17, sku: 'SKU-0017', nombre: 'Mascarilla N95 (caja x10)',  descripcion: 'Filtro 95%, certificada NIOSH',        categoria: 'Seguridad industrial',      precio: 45.00,  stock: 50,  proveedor: '3M',           ubicacion: 'Pasillo E-1' },
  { id: 18, sku: 'SKU-0018', nombre: 'Nivel de burbuja 60cm',      descripcion: 'Aluminio, 3 burbujas',                 categoria: 'Medicion',                  precio: 28.00,  stock: 22,  proveedor: 'Truper',       ubicacion: 'Pasillo A-2' }
];

export const categoriasMock = [
  { nombre: 'Herramientas manuales',    icono: 'wrench' },
  { nombre: 'Herramientas electricas',  icono: 'drill'  },
  { nombre: 'Ferreteria',               icono: 'bolt'   },
  { nombre: 'Medicion',                 icono: 'ruler'  },
  { nombre: 'Pinturas',                 icono: 'brush'  },
  { nombre: 'Seguridad industrial',     icono: 'shield' },
  { nombre: 'Electrico',                icono: 'plug'   }
];

export const pedidosMock = [
  { id: 'PED-2026-001', fecha: '2026-04-28', proveedor: 'Bosch',        items: 3,  total: 1280.00, estado: 'Recibido'    },
  { id: 'PED-2026-002', fecha: '2026-05-01', proveedor: 'Stanley Peru', items: 5,  total: 425.50,  estado: 'En transito' },
  { id: 'PED-2026-003', fecha: '2026-05-04', proveedor: 'Steelpro',     items: 8,  total: 690.00,  estado: 'Pendiente'   }
];
