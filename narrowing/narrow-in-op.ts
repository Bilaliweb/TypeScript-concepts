// Narrowing using in operator
// type Car = {
//     numDoors: number
// }

// type Bike = {
//     windShield: boolean
// }

// function checkVehicle(vehicle: Car | Bike) {
//     if ('numDoors' in vehicle) {
//         console.log("Vehicle: ", vehicle.numDoors);
//     }
//     else {
//         console.log("Bike windshield: ", vehicle.windShield);
//     }
// }

// checkVehicle({windShield: false})


// Exercise:
interface Circle {
    radius: number,
    type: 'circle'
}

interface Rectangle {
    width: number,
    height: number,
    type: 'rectangle'
}

type Shape = Circle | Rectangle

function getArea(shape: Shape) {
    // Calculate the area based on the properties provided to shape param
    // For Circle
    if ("radius" in shape && shape.type === 'circle') {
        return Math.PI * shape.radius * shape.radius
    }

    // For rectangle
    if ("width" in shape && "height" in shape && shape.type === 'rectangle') {
        return shape.width * shape.height
    }

}
const circle: Shape = {
    radius: 20,
    type: 'circle'
}
const rectangle: Shape = {
    width: 14,
    height: 20,
    type: 'rectangle'
}

const result = getArea(circle)
console.log("Check result: ", result);