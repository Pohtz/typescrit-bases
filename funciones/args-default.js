"use strict";
(() => {
    const fullName = (firstName, lastName, upper = false) => {
        return `${firstName} ${lastName || 'No Last Name'}`;
    };
    const name = fullName('Tony');
    console.log({ name });
})();
