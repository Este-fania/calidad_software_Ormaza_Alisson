const buscarArmadura = require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura');
describe('prueba de buscar armadura',() =>{

    test('buscar armadura que devuelve null',()=>{
        const armadurasEvaluar =[
            {nombre: "IroMan", modelo:"X35", energia:80},
            {nombre: "Thor", modelo:"Z54", energia:70},
            {nombre: "Loky", modelo:"X75", energia:80},
        ];

        const rmodeloBuscar = 'X77'
        const resultado = buscarArmadura
        (
            armadurasEvaluar.modeloBuscar
        );
        expect(resultado).toBeNull();
    });
});