const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

let passengers = ['Baida','Kwizera','Isma']
let destinations = ['London','Paris','NewYork']

function updateTrain(newName, newDestination){
    passengers.unshift(newName)
    destinations.unshift(newDestination)
    console.log(`Name: ${newName} -Destination: ${newDestination}`)
}

let  arrived = passengers[2]
passengers.pop()
destinations.pop()
rl.question("Enter a New Customer's Name: ", function(newName){
    rl.question("Enter a New Customer's destination: ", function(newDestination){
      console.log(`Arrived Passengers: ${arrived}\n`)
      console.log(`Updated Passenger list: \n`)
      console.log(`Name: ${passengers[0]} -Destination: ${destinations[0]}`)
       console.log(`Name: ${passengers[1]} -Destination: ${destinations[1]}`)
        updateTrain(newName,newDestination)
      rl.close()
    })
})
