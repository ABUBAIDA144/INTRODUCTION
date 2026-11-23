const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

function convertWorkoutTime(totalMinutes){
    let hours = totalMinutes / 60
    let mins = totalMinutes % 60 
   console.log(`The WorkoutTime is: ${Math.floor(hours)} hours and ${mins} minutes`)
}

rl.question("Enter Total Workout Time in a Minutes: ", function(totalMinutes){
    convertWorkoutTime(Number(totalMinutes))
    rl.close()
})