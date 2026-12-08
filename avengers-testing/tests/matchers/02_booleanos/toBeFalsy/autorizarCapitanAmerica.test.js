const {autorizarCapitanAmerica}=
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe('Autorizacion de mision de capitan amaerica',() =>{

    test('esperar negativa de autorizacion capitan america',()=>{
        const energia=60;
        const escudo= 40;

        const resultado=autorizarCapitanAmerica(
            energia, escudo
        );
        expect(resultado).toBeFalsy();
    });
});