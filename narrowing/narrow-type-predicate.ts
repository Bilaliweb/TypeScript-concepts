// Predicate function isNumber to return true if param is of type number otherwise false.
/**
 * Return type of a function written as function test(param: unknown): param is number {} represents to be a predicate. 
 * While just mentioning the return type is not predicate like: function test(param: unknown): string {}
 */ 
function isNumber(param: any): param is number {
    return typeof param === 'number';
}

const vary: unknown = 34
const checkNum = isNumber(vary)
console.log("Check res: ", checkNum);
if (checkNum) {
    console.log("New res: ", vary + 1)
}


function isArray(param: any): param is Array<unknown> {
    return Array.isArray(param)
}

const arr: unknown = [1, 2, 3]
const checkArr = isArray(arr)
console.log("check arr: ", checkArr);

if(checkArr) {
    console.log("First element from array: ", arr[0])
}
