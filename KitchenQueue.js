const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

let orders =  ["Burger", "Pizza", "Pasta", "Salad"]
let tables = [4, 2, 7, 1]

function processKitchen(newOrder, newTable, canceledOrder){
    let servedOrders = orders.shift();
    tables.shift()

    orders.unshift(newOrder)
    tables.unshift(newTable)

    let i = orders.indexOf(canceledOrder)
    orders.splice(i,1).join(",")
    tables.splice(i,1).join(",")
      console.log(`The served orders: ${servedOrders}`)
      console.log(`Remaining orders: ${orders}`)
}

rl.question("Enter a New Order: ", function(newOrder){
    rl.question("Enter a New Table: ", function(newTable){
        rl.question("Enter a canceled Order: ", function(canceledOrder){
            processKitchen(newOrder, newTable, canceledOrder)
          rl.close()
        })
    })
})