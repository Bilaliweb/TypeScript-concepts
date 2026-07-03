// Narrowing with instanceOf
class Animal {
    name: string;
    constructor (name: string) {
        this.name = name
    }
}

class Dog extends Animal {
    breed: string;
    constructor(breed: string, name: string) {
        super(name);
        this.breed = breed;
    }
}

/**
 * Function isDog should accept a param of type Animal and returns true if argument is an instance of Dog class otherwise returns false
 */

function isDog(arg: Animal): boolean {
    // 1.
    // if (arg instanceof Dog) {
    //     return true
    // }
    // else {
    //     return false
    // }

    // 2.
    return arg instanceof Dog;
}

const responseDog = new Dog('US breed', 'Dog name')
const responseAnimal = new Animal('James')

const checkDog = isDog(responseDog)
const checkAnimal = isDog(responseAnimal)
console.log("Response check dog: ", checkDog);
console.log("Response check animal: ", checkAnimal);
