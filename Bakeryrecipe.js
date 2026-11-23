const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

let ingredients = ["Flour (g)", "Sugar (g)", "Eggs"]
let amounts = [250, 100, 3]

function scaleRecipe(batches){
    amounts[0] = amounts[0] * batches
    amounts[1] = amounts[1] * batches
    amounts[2] = amounts[2] * batches
   
    console.log(`FInal Recipe\n`)
    console.log(`ingredients: \n`)
    console.log(`${ingredients[0]}: ${amounts[0]}`)
    console.log(`${ingredients[1]}: ${amounts[1]}`)
    console.log(`${ingredients[2]}: ${amounts[2]}`)
}

rl.question("How Batches do you want to bake? :", function(batches){
    scaleRecipe(Number(batches))
    rl.close()
})