const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

function calc(a,b,c){
   let d = (b*b) - (4 * a * c)
   let x1 = (-b + Math.sqrt(d))/ (2*a) 
   let x2 = (-b - Math.sqrt(d))/ (2*a) 

   console.log(`${a}x ^ 2 + ${b}x + ${c} `)
   console.log(`Root 1: ${x1}`)
   console.log(`Root 2: ${x2}`)
}

rl.question("Enter the value of a: ", function(a){
    rl.question("Enter the value of b: ", function(b){
        rl.question("Enter the value of c", function(c){
          calc(Number(a),Number(b),Number(c))
        })
    })
     
})