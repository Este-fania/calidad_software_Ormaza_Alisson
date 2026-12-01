function calcularEdad (
    anoNacimiento,
    anioActual
) {
    const edad = anioActual - anoNacimiento;
    return edad;
}

module.exports = {calcularEdad};