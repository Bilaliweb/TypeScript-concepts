// function earlyReturn (x: string | null) {
//     if ( x !== null ) {
//         return x.length;
//     }

//     console.log("X after early return...", x);
// }

// const chk = earlyReturn(null)
// console.log("check res: ", chk);


function yellHi(name: string | null) {
    if (name !== null) {
        return name.toUpperCase()
    }

    else {
        return 'Hi there...'
    }
}

const resp = yellHi('Hello world g!')
const resp1 = yellHi(null)
console.log("Resp: ", resp);
console.log("Resp 1: ", resp1);
