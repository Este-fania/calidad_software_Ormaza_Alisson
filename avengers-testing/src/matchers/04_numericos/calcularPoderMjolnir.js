function calcularPoderMjolnir(
    energiaBase, cantidadRayos, hayTormenta) {
        let poder = energiaBase+cantidadRayos*25;
        if (hayTormenta) {
            poder*=1.5
        }
        return poder;
    }

    function calcularProduccionEnergetica(
        moduloPrincipal,
        modulosSecundario,
        moduloAuxiliar
    ){

        return moduloPrincipal+
        modulosSecundario+
        moduloAuxiliar
    }

    function procesarLecturaEnergetica (lectura){
        return Number (lectura);
    }

    module.exports = {
        calcularPoderMjolnir,
        calcularProduccionEnergetica,
        procesarLecturaEnergetica
    };


