const {calcularEdad} 
       = require('../src/edad');

test ('Testiar edad', () => {
    const resultado = 
        calcularEdad(1990, 2023);
    expect(resultado).toBe(33);
});





