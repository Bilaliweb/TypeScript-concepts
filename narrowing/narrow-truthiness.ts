/**
 * Type narrowing via truthiness
 */
// function log (value: string | null | undefined) {
//     // Without strict or just with simple truthiness check can lead to surprises

//     // if (value) {
//     //     return value.toUpperCase()
//     // }
//     // else {
//     //     console.log("Value: ", value);
//     // }
    
//     // Strictness is required for avoiding surprises
//     if (typeof value === 'string') {
//         return value.toUpperCase()
//     }
//     else {
//         console.log("Value: ", value);
//     }
// }

// const check3 = log('')
// console.log("Result: ", check3);


// Return 'Truethy' on true values and 'Falsy' on false ones
// function isTruthy (value: unknown): void {
//     console.log(value ? 'Truthy' : 'Falsy')
// }

// isTruthy('')

// Should return true if value is an Array with at least 1 element otherwise false

// 1st way:
// function isNonEmptyArray (value: unknown): boolean {
//     if (Array.isArray(value) && value.length > 0) return true
//     else return false
// }

// 2nd way
function isNonEmptyArray (value: unknown): boolean {
    return Array.isArray(value) && value.length > 0;
}

const res = isNonEmptyArray([1])
console.log("Result: ", res);