(()=>{


    const error = (message: string):never=>{
     
        throw new Error('Error');
    }

    error("aux ilio!");
    console.log("Hola Mundo");

})();