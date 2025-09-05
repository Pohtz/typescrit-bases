"use strict";
(() => {
    let avengers = 5;
    const villians = 20;
    console.log({ avengers, villians });
    if (avengers > villians) {
        console.log('We are in troubles');
    }
    else {
        console.log('We are saved!');
    }
    avengers = Number('55A'); // NaN
    console.log({ avengers });
})();
