const AgroValidators = (() => {
  const allowedUnitsByProduct = {
    leche: ['litros'],
    maiz: ['kilos', 'bultos'],
    cafe: ['kilos', 'arrobas'],
    yuca: ['kilos', 'bultos'],
    huevos: ['unidades']
  };

  function isEmpty(value) {
    return value === undefined || value === null || String(value).trim() === '';
  }

  function normalizeText(value) {
    return String(value || '').trim().toLowerCase();
  }

  function validateProductionRecord(record, index, allRecords) {
    const issues = [];
    const warnings = [];

    const producto = normalizeText(record.producto);
    const unidad = normalizeText(record.unidad);
    const cantidad = Number(record.cantidad);

    // Validaciones basicas
    if (isEmpty(record.fecha)) {
      issues.push('Fecha vacia');
    }

    if (isEmpty(record.producto)) {
      issues.push('Producto vacio');
    }

    if (isEmpty(record.responsable)) {
      warnings.push('Responsable no asignado');
    }

    // Validacion cantidad
    if (isEmpty(record.cantidad)) {
      issues.push('Cantidad vacia');
    } else if (Number.isNaN(cantidad)) {
      issues.push('Cantidad no numerica');
    } else if (cantidad < 0) {
      issues.push('Cantidad negativa');
    } else if (cantidad === 0) {
      warnings.push('Cantidad en cero');
    }

    // Validacion unidad
    if (isEmpty(record.unidad)) {
      issues.push('Unidad vacia');
    }

    // Validacion unidad segun producto
    if (
      producto &&
      allowedUnitsByProduct[producto] &&
      !allowedUnitsByProduct[producto].includes(unidad)
    ) {
      issues.push(`Unidad incoherente para ${producto}`);
    }

    // Validacion producto vacio extra
    if (!producto || producto.trim() === "") {
      issues.push("Producto vacio");
    }

    // Validacion duplicados
    const duplicate = allRecords.find((item, i) =>
      i !== index &&
      normalizeText(item.fecha) === normalizeText(record.fecha) &&
      normalizeText(item.producto) === producto &&
      Number(item.cantidad) === cantidad &&
      normalizeText(item.unidad) === unidad
    );

    if (duplicate) {
      warnings.push('Registro duplicado');
    }

    return buildValidationResult(issues, warnings);
  }

  function validateInventoryItem(item) {
    const issues = [];
    const warnings = [];

    if (isEmpty(item.producto)) {
      issues.push('Producto de inventario vacio');
    }

    if (isEmpty(item.categoria)) {
      warnings.push('Categoria no definida');
    }

    const cantidad = Number(item.cantidad);

    if (Number.isNaN(cantidad)) {
      issues.push('Cantidad no numerica');
    } else if (cantidad < 0) {
      issues.push('Cantidad negativa');
    } else if (cantidad === 0) {
      warnings.push('Stock en cero');
    }

    // Validacion estado
    const estadosValidos = ['disponible', 'agotado', 'pendiente'];

    const estado = normalizeText(item.estado);

    if (estado && !estadosValidos.includes(estado)) {
      issues.push('Estado no reconocido');
    }

    return buildValidationResult(issues, warnings);
  }

  function buildValidationResult(issues, warnings) {
    if (issues.length > 0) {
      return { status: 'error', label: 'Error', issues, warnings };
    }

    if (warnings.length > 0) {
      return { status: 'warning', label: 'Advertencia', issues, warnings };
    }

    return { status: 'ok', label: 'Valido', issues, warnings };
  }

  return {
    validateProductionRecord,
    validateInventoryItem,
    isEmpty,
    normalizeText
  };
})();