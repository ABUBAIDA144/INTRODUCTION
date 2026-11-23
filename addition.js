const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})
function addNumbers(num1,num2)){
    return num1 + num2
}
rl.question("Please Enter the Number: ", function(number_1){
    rl.question("Please Enter the Number: ", function(number_2){
    console.log(addNumbers())
    }
}