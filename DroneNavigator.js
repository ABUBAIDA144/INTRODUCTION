const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

function calculateDirectDistance(x, y, z){
    let total = (x * x) + (y * y) + (z * z)
    Math.sqrt(total)
    console.log(`The final return distance: ${total}`)
}
rl.question("Enter the value of X distance: ", function(x){
    rl.question("Enter the value of Y distance: ", function(y){
        rl.question("Enter the value of Z distance: ", function(z){
            console.log("Flight Data: \n")
            console.log(`Distance (forward): ${x}`)
            console.log(`Distance (sideway): ${y}`)
            console.log(`Distance (altitude): ${z}`)
            calculateDirectDistance(Number(x),Number(y),Number(z))
            rl.close()
        })
    })
})