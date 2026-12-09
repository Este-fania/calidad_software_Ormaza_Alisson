const {generarCodigoMision, transferirEnergia} = 
     require('../../../src/matchers/07_string/codigos');
describe('Prueba Generar Codigo Mision',() =>{

    test('El codigo comienza con SHIELD',()=>{
        const resultado = generarCodigoMision('alta', 25);
        console.log(resultado);
        expect(resultado).toMatch(/^SHIELD/);
    }); 

});

describe('Transferencia de Energia',() =>{

    test('Transfiere energia correctamente',()=>{
        const resultado = transferirEnergia(80, 40, 20);
        console.log(resultado);
        expect(()=>{
                transferirEnergia(20, 40, 30);
        }).toThrow ('energia insuficiente');
    }); 

    test('Impide superar la capacidad maxima',()=>{
        expect(()=>{
                transferirEnergia(80, 90, 20);
        }).toThrow ('energiamaxima superada');
    }); 

    test('Comprueba el tipo de excepcion',()=>{
        expect(()=>{
                transferirEnergia(80, 90, 20);
        }).toThrow ('Error');
    }); 
});



