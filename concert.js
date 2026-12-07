const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

let attendees =  ["Alex", "Maya", "Liam", "Noah"]
let ticketprice= [100, 120, 90, 80]
let drinkVouchers = [2, 1, 3, 2]

function upgradeSeating(vipName, vipPrice, targetPerson){
    attendees.splice(1, 0, vipName)
    ticketprice.splice(1, 0, vipPrice)
    drinkVouchers.splice(1, 0, 3)

    let targetIndex = attendees.indexOf(targetPerson)
    ticketprice[targetIndex] = ticketprice[targetIndex] * 0.85

    drinkVouchers[0] = drinkVouchers[0] + drinkVouchers[targetIndex]
    drinkVouchers[targetIndex] = 0

    let frontrow = attendees.splice(0,3)
    console.log(`Front Row:", ${frontrow}`);
    console.log(`Updated price for ${targetPerson}: ${ticketprice[targetIndex]}`)
    console.log(`Total vouchers at index 0: ${drinkVouchers[0]}`)
}

rl.question("Enter a VIP Name: ", function(vipName){
    rl.question("Enter a VIP Price: ", function(vipPrice){
        rl.question("Enter a Target Person: ", function(targetPerson){
            upgradeSeating(vipName, vipPrice, targetPerson)
          rl.close()
        })
    })
})