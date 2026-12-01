const {recargarEnergia} 
       = require('../src/recargarEnergia');

test ('Calculo de recarga de energia', () => {
    const resultado = 
        recargarEnergia(50,40);
    expect(resultado).toBe(90);
});

test ('calculo de la recarga normal', () => {
    const resultado = 
        recargarEnergia(10,20);
    expect(resultado).toBe(30);
});


test ('calcular la recarga de la energia sin recargar ', () => {
    const resultado = 
        recargarEnergia(60,0);
    expect(resultado).toBe(60);
});





