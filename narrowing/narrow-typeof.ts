// Tutorial No.6

/**
 * Function isNumber will accept a param as value and returns true if type is number
 */
// function isNumber (value: unknown): boolean {
//     return typeof value === 'string';
// }

// const check = isNumber('23')
// console.log("Check: ", check);

/**
 * Function processValue will accept a param as value and returns different result based on value's type
 */
function processValue(value: unknown): string | number | boolean | null {
  if (typeof value === "number") return value * 2;
  else if (typeof value === "string") return value.toUpperCase();
  else if (typeof value === "boolean") return !value;
  else return null;
}

const check2 = processValue(true)
console.log("Result: ", check2);