"use strict";
(() => {
    // Tipos
    const batman = 'Bruce';
    const superman = 'Clark';
    const existe = false;
    const Heroes = [batman, superman];
    console.log("1° Nombres reales de los heroes: ", batman, superman);
    // Tuplas
    const hideIdHero = [batman, superman];
    const villano = ['Lex Lutor', 5, true];
    console.log("2° Tuplas: ", hideIdHero, villano);
    hideIdHero[0] = 'Batman';
    hideIdHero[1] = 'superman';
    console.log("2° Tuplas Parejas Modificadas: ", hideIdHero);
    villano[0] = 'Cheetah';
    villano[1] = 10;
    villano[2] = false;
    console.log("2° Tuplas Villano Modificadas: ", villano);
    // Arreglos
    const aliados = ['Mujer Maravilla', 'Acuaman', 'San', 'Flash'];
    console.log("3° estos son los aliados: ", aliados);
    //Enumeraciones
    let fuerza;
    (function (fuerza) {
        fuerza[fuerza["acuaman"] = 0] = "acuaman";
        fuerza[fuerza["batman"] = 1] = "batman";
        fuerza[fuerza["flash"] = 5] = "flash";
        fuerza[fuerza["superman"] = 100] = "superman";
    })(fuerza || (fuerza = {}));
    const fuerzaAcuaman = fuerza.acuaman;
    const fuerzaBatman = fuerza.batman;
    const fuerzaFlash = fuerza.flash;
    const fuerzaSuperman = fuerza.superman;
    const fuerzaIterable = fuerza.flash;
    console.log("4° Esta es la fuerza por heroe", fuerza);
    // Retorno de funciones
    function activar_batiseñal() {
        return '5 °activada';
    }
    function pedir_ayuda() {
        console.log('5° Auxilio!!!');
    }
    // Aserciones de Tipo
    const poder = '100';
    const largoDelPoder = poder.length;
    console.log(largoDelPoder);
})();
