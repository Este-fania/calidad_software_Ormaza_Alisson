const {costototalcombustible} = 
require('../src/costoTotalcombustible');

test ('Calculo del total del combustible', () => {
    const resultado = 
        costototalcombustible(12,50,12);
    expect(resultado).toBe(7800);
});







