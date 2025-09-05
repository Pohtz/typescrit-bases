(() =>{


    const addNumber = ( a: number, b: number )  => a +b;
    const greet = (name: string) => `Hola ${name}`;
    const saveTheWorld = () => `El mundo esta salvado`;

    let myfuction;

    myfuction = 10;
    console.log(myfuction);

    myfuction = addNumber;
    console.log(myfuction(1,2));

    myfuction = greet;
    console.log(myfuction('Fernando'));

    myfuction = saveTheWorld;
    console.log(myfuction());



}) ()