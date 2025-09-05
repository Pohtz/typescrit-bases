(() => {

    // Tipos
    const batman: string = 'Bruce';
    const superman: string = 'Clark';
  
    const existe: boolean = false;
    
    const Heroes: string[] = [batman, superman ];
   
    console.log("1° Nombres reales de los heroes: ", batman, superman);
    
  
    // Tuplas
    const hideIdHero: [string,string] = [batman,superman];
    const villano: [string,number,boolean] = ['Lex Lutor',5,true];

     console.log("2° Tuplas: ", hideIdHero, villano);

      hideIdHero[0] = 'Batman';
      hideIdHero[1] = 'superman';
      
      console.log("2° Tuplas Parejas Modificadas: ", hideIdHero);

      villano[0] = 'Cheetah';
      villano[1] = 10;
      villano[2] = false;

      console.log("2° Tuplas Villano Modificadas: ", villano);


   
  
    // Arreglos
    const aliados: string[] = ['Mujer Maravilla','Acuaman','San', 'Flash'];
    
    console.log("3° estos son los aliados: ", aliados );
  
    //Enumeraciones

     enum fuerza {
      acuaman = 0,
      batman = 1,
      flash = 5,
      superman = 100,
    }

    const fuerzaAcuaman   :fuerza = fuerza.acuaman;
    const fuerzaBatman    :fuerza = fuerza.batman;
    const fuerzaFlash     :fuerza = fuerza.flash;
    const fuerzaSuperman  :fuerza = fuerza.superman;
    const fuerzaIterable  :fuerza = fuerza.flash;

    console.log("4° Esta es la fuerza por heroe", fuerza);
  
    // Retorno de funciones
    function activar_batiseñal():string {
      return '5 °activada';
    }
  
    function pedir_ayuda():void {
      console.log('5° Auxilio!!!');
    }
  
    // Aserciones de Tipo
    const poder: any = '100';
    const largoDelPoder:number = (poder as string ).length;
    console.log( largoDelPoder );
  
  
  })()
  
  