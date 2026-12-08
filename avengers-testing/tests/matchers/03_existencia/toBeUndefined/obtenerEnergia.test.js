const obtenerEnergia = require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia');
describe('prueba de buscar Heroe',() =>{

    test('Buscar y mostrar energia',()=>{
        const heroes =[
            {nombre: "IroMan", modelo:"X35", energia:80},
            {nombre: "Thor", modelo:"Z54", energia:70},
            {nombre: "Loky", modelo:"X75", energia:80},
        ];

        const nombreHeroe = 'Thanos'
        const resultado = obtenerEnergia(
            heroes,nombreHeroe
        );
        expect(resultado).toBeUndefined();
    });
});

 test('Buscar y mostrar energia',()=>{
        const heroes =[
            {nombre: "IronMan", modelo:"X35", energia:80},
            {nombre: "Thor", modelo:"Z54", energia:70},
            {nombre: "Loky", modelo:"X75", energia:80},
        ];

        const nombreHeroe = 'IronMan'
        const resultado = obtenerEnergia(
            heroes,nombreHeroe
        );
        expect(resultado).toBeUndefined();
    });

