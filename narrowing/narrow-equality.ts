// Narrowing via equality
function narrowViaEquality (x: string | number, y: boolean | number, z: string | null) {
    /**
     * For equality check, if we are not about to explicitly check the type of variables, then it is important that only one type can be common in those variables.
     * e.g; 
     * x has types string and number
     * y has type string and boolean
     * Now both have string in common which is fine but the way we have if block these two can't have 2 common types like they can't have string and boolean in common at the same type.
     * 
     * If we want to make custom logic then we have to explicitly check for types in if condition for desired variables.
     */
    // 1.
    if (x === y) {
        console.log("In if block...");
        
        // Built in methods will be available as per common type in between x and y
        return [x.toPrecision(14),
        y.toPrecision(5)]
    }

    // 2.
    if (typeof x === 'string' && typeof z === 'string') {
        console.log("In 2nd if block...");
        
        return [x.toUpperCase(),
        z.toLowerCase()]
    }
}

const res1 = narrowViaEquality(12, 12, 'hi')
console.log("Res: ", res1);
