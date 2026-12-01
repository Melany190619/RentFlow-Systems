// Datos simulados en memoria mientras se integra el esquema SQL
let catalogoMobiliario = [
    {
        id: 1,
        clave: 'SL-001',
        nombre: 'Silla Tiffany',
        categoria: 'Sillas',
        precio_dia: 85,
        stock_total: 180,
        stock_disponible: 120,
        descripcion: 'Silla blanca y elegante para bodas, cenas y celebraciones. Ligera y fácil de transportar.',
        imagen_url: '/uploads/silla-tiffany.jpg',
        historial: [
            {
                usuario: 'Admin_Jose',
                accion: 'Creó el producto en el catálogo',
                dispositivo: 'Windows PC',
                fecha: '2026-07-27 14:04:00'
            }
        ]
    },
    {
        id: 2,
        clave: 'MS-001',
        nombre: 'Mesa redonda',
        categoria: 'Mesas',
        precio_dia: 240,
        stock_total: 40,
        stock_disponible: 32,
        descripcion: 'Mesa redonda para 10 personas con cubierta de fibra de vidrio resistente.',
        imagen_url: '/uploads/mesa-redonda.jpg',
        historial: [
            {
                usuario: 'Admin_Maria',
                accion: 'Creó el producto en el catálogo',
                dispositivo: 'Computadora Linux',
                fecha: '2026-08-08 01:57:00'
            }
        ]
    }
];

// Función auxiliar para quitar acentos y normalizar texto (Fuzzy Search)
const normalizarTexto = (texto) => {
    return texto
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
};

// GET /api/mobiliario (Soporta ?search=... y ?categoria=...)
const obtenerMobiliario = (req, res) => {
    const { search, categoria } = req.query;
    let resultados = [...catalogoMobiliario];

    if (categoria && normalizarTexto(categoria) !== 'todos') {
        const catBuscada = normalizarTexto(categoria);
        resultados = resultados.filter(item => normalizarTexto(item.categoria) === catBuscada);
    }

    if (search) {
        const termino = normalizarTexto(search);
        resultados = resultados.filter(item =>
            normalizarTexto(item.nombre).includes(termino) ||
            normalizarTexto(item.clave).includes(termino) ||
            normalizarTexto(item.descripcion).includes(termino)
        );
    }

    res.status(200).json({
        status: 'success',
        total: resultados.length,
        data: resultados
    });
};

// POST /api/mobiliario (Alta de nuevo mobiliario - Solo Admin)
const crearMobiliario = (req, res) => {
    const { clave, nombre, categoria, precio_dia, stock_total, descripcion } = req.body;

    if (!nombre || !categoria || !precio_dia || !stock_total) {
        return res.status(400).json({
            status: 'error',
            message: 'Nombre, categoría, precio por día y stock son obligatorios.'
        });
    }

    const nuevoMueble = {
        id: catalogoMobiliario.length + 1,
        clave: clave || `MOB-00${catalogoMobiliario.length + 1}`,
        nombre,
        categoria,
        precio_dia: Number(precio_dia),
        stock_total: Number(stock_total),
        stock_disponible: Number(stock_total),
        descripcion: descripcion || '',
        imagen_url: '/uploads/default-mueble.jpg',
        historial: [
            {
                usuario: 'Admin_Actual',
                accion: 'Creó el producto',
                dispositivo: req.headers['user-agent'] || 'Navegador Web',
                fecha: new Date().toISOString()
            }
        ]
    };

    catalogoMobiliario.push(nuevoMueble);

    res.status(201).json({
        status: 'success',
        message: 'Mobiliario registrado correctamente',
        data: nuevoMueble
    });
};

// PUT /api/mobiliario/:id (Edición + Registro automático en auditoría)
const editarMobiliario = (req, res) => {
    const { id } = req.params;
    const { nombre, categoria, precio_dia, stock_disponible, descripcion } = req.body;

    const index = catalogoMobiliario.findIndex(item => item.id === Number(id));
    if (index === -1) {
        return res.status(404).json({
            status: 'error',
            message: 'Artículo no encontrado en el catálogo.'
        });
    }

    const anterior = catalogoMobiliario[index];
    const cambios = [];

    if (nombre && nombre !== anterior.nombre) {
        cambios.push(`Editó el nombre de '${anterior.nombre}' a '${nombre}'`);
        anterior.nombre = nombre;
    }
    if (stock_disponible !== undefined && Number(stock_disponible) !== anterior.stock_disponible) {
        cambios.push(`Actualizó el stock disponible a ${stock_disponible} unidades`);
        anterior.stock_disponible = Number(stock_disponible);
    }
    if (precio_dia !== undefined) anterior.precio_dia = Number(precio_dia);
    if (categoria) anterior.categoria = categoria;
    if (descripcion !== undefined) anterior.descripcion = descripcion;

    if (cambios.length > 0) {
        anterior.historial.push({
            usuario: 'Admin_Actual',
            accion: cambios.join(' | '),
            dispositivo: req.headers['user-agent'] || 'Navegador Web',
            fecha: new Date().toISOString()
        });
    }

    res.status(200).json({
        status: 'success',
        message: 'Mobiliario actualizado',
        data: anterior
    });
};

module.exports = {
    obtenerMobiliario,
    crearMobiliario,
    editarMobiliario
};