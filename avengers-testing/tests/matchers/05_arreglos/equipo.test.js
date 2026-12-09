const {obtenerHeroesDisponibles, 
      obtenerObjetoHeroesDisponibles}
      = require('../../../src/matchers/05_arreglos/equipo');
describe('prueba obtener heroes disponibles',() =>{

    test('Incluye thor entre los heroes disponibles ',()=>{
        const heroes = [
            {nombre:'Thor', energia: 90, ocupado: false},
            {nombre:'Hulk', energia: 80, ocupado: true},
            {nombre:'Iron Man', energia: 70, ocupado: false},
        ]
        const resultado = obtenerHeroesDisponibles(heroes);
        console.log(resultado);
        expect (resultado).toContain('Thor');
    });
});


describe('prueba obtener objetos heroes disponibles',() =>{

    test('Incluye thor entre los heroes disponibles ',()=>{
        const heroes = [
            {nombre:'Thor', energia: 90, ocupado: false},
            {nombre:'Hulk', energia: 80, ocupado: true},
            {nombre:'Iron Man', energia: 70, ocupado: false},
        ]
        const resultado = obtenerObjetoHeroesDisponibles(heroes);
        /* resultado = [
        {nombre:'Thor', energia: 90, ocupado: false},
        {nombre:'Iron Man', energia: 70, ocupado: false}
        ]*/
        console.log(resultado);
        expect (resultado).toContainEqual({nombre:'Thor', energia: 90, ocupado: false});
    });

    test('Determinar Tamaño del arreglo ',()=>{
        const heroes = [
            {nombre:'Thor', energia: 90, ocupado: false},
            {nombre:'Hulk', energia: 80, ocupado: true},
            {nombre:'Iron Man', energia: 70, ocupado: false},
        ]
        const resultado = obtenerObjetoHeroesDisponibles(heroes);
        /* resultado = [
        {nombre:'Thor', energia: 90, ocupado: false},
        {nombre:'Iron Man', energia: 70, ocupado: false}
        ]*/
        console.log(resultado);
        expect (resultado).toHaveLength(2)
    });
});


