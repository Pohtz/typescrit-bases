"use strict";
(() => {
    const fullName = (firsName, lastName) => {
        return '${firstName}${ lastName}';
    };
    const name = fullName('Tony', 'Stark');
    console.log({ name });
})();
