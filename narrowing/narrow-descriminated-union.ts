interface IsCircle {
    radius: number,
    type: 'circle'
}

interface IsRectangle {
    width: number,
    height: number,
    type: 'rectangle'
}

// Descriminated Union
type ShapeIs = IsCircle | IsRectangle

// 1st way.
function checkArea(shape: ShapeIs) {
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

// 2nd way.
function calculateArea(shape: ShapeIs) {
    switch(shape.type) {
        case 'circle':
            return Math.PI * shape.radius * shape.radius
        case 'rectangle':
            return shape.width * shape.height
        default:
            return 'Invalid shape'
    }
}

const checkCircle: ShapeIs = {
    radius: 20,
    type: 'circle'
}
const checkRectangle: ShapeIs = {
    width: 14,
    height: 20,
    type: 'rectangle'
}

const checkResult = checkArea(checkCircle)
console.log("Check result: ", checkResult)

const checkResultForSwitchCase = calculateArea(checkCircle)
console.log("Check result for switch case: ", checkResultForSwitchCase)