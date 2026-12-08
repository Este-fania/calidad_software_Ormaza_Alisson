const {calcularAutonomiavuelo} =
require ('../../../src/matchers/toBe/calcularAutonomiavuelo');
describe ('Autonomia del vuelo de Iro Man', () => {
    test('calculo los minutos del vuelo', ()=>{
        const energia =100;
        const consumo =5;
        const resultado = 
                       calcularAutonomiaVuelo(energia,consumo);
        expect(resultado).toBe(17);

    });
    test ('calculo los minutos de vuelos con reserva', () => {
        const resultado = 
             calcularAutonomiaVuelo(20,5);
        expect (resultado).toBe(1);
    
    });

    test('calculo los minutos de los vuelos con reserva insuficiente', () => {
        const resultado = 
             calcularAutonomiaVuelo(10,5);
        expect (resultado).toBe(0);

    });
});