const AgroReports = (() => {

  // =========================
  // Construir reporte
  // =========================
  function buildReport(data) {

    const lines = [];

    lines.push('====================================');
    lines.push('REPORTE DE INTEGRIDAD - AGRODATA');
    lines.push('====================================');
    lines.push('');

    data.forEach((item, index) => {

      lines.push(`Registro #${index + 1}`);
      lines.push(`Estado: ${item.validation.label}`);

      // Mostrar errores
      if (item.validation.issues.length > 0) {

        lines.push('Errores:');

        item.validation.issues.forEach(error => {
          lines.push(` - ${error}`);
        });
      }

      // Mostrar advertencias
      if (item.validation.warnings.length > 0) {

        lines.push('Advertencias:');

        item.validation.warnings.forEach(warning => {
          lines.push(` - ${warning}`);
        });
      }

      lines.push('------------------------------------');
    });

    return lines.join('\n');
  }

  // =========================
  // Exportar TXT
  // =========================
  function downloadTextReport(
    content,
    filename = 'reporte_integridad.txt'
  ) {

    const blob = new Blob(
      [content],
      {
        type: 'text/plain;charset=utf-8'
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  // =========================
  // Exportar PDF
  // =========================
  function downloadPdfReport(
    content,
    filename = 'reporte_integridad.pdf'
  ) {

    // Verificar jsPDF
    if (!window.jspdf) {

      alert('jsPDF no esta cargado correctamente');

      return;
    }

    // Obtener jsPDF
    const { jsPDF } = window.jspdf;

    // Crear documento PDF
    const doc = new jsPDF();

    // =========================
    // Titulo
    // =========================
    doc.setFontSize(18);

    doc.text(
      'Reporte AgroData',
      10,
      20
    );

    // =========================
    // Subtitulo
    // =========================
    doc.setFontSize(12);

    doc.text(
      'Reporte de integridad de informacion',
      10,
      30
    );

    // =========================
    // Contenido
    // =========================
    const splitText = doc.splitTextToSize(
      content,
      180
    );

    doc.setFontSize(10);

    doc.text(
      splitText,
      10,
      45
    );

    // =========================
    // Descargar PDF
    // =========================
    doc.save(filename);
  }

  // =========================
  // Exportaciones
  // =========================
  return {

    buildReport,

    downloadTextReport,

    downloadPdfReport
  };

})();