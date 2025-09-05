(() => {
    const fullName = (firstName: string, lastName?: string, upper:boolean = false): string => {

        return `${firstName} ${lastName || 'No Last Name' }`;

    }
        const name =fullName( 'Tony', );

        console.log({name});

})()