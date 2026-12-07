const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

let items = ["Headphones", "Mouse", "Keyboard"]
let unitPrices = [80, 25, 60]
let quantities = [1, 2, 1]

function runCheckout(itemToReplace, newItem, newPrice, newQty, discountPercent, taxPercent) {

  let swapIndex = items.indexOf(itemToReplace)
  items.splice(swapIndex, 1, newItem)
  unitPrices.splice(swapIndex, 1, newPrice)
  quantities.splice(swapIndex, 1, newQty)

  let lineTotals = [unitPrices[0] * quantities[0],unitPrices[1] * quantities[1],unitPrices[2] * quantities[2]]

  let subtotal = lineTotals[0] + lineTotals[1] + lineTotals[2]
  let discountAmount = subtotal * (discountPercent / 100)
  let discountedTotal = subtotal - discountAmount
  let taxAmount = discountedTotal * (taxPercent / 100)
  let finalTotal = Math.round(discountedTotal + taxAmount)

  let featuredItems = items.slice(0, 2).join(" & ")

  console.log(`Featured Items: ${featuredItems}`)
  console.log(`Subtotal: ${subtotal}`)
  console.log(`Discount Amount: ${discountAmount}`)
  console.log(`Tax Amount: ${taxAmount}`)
  console.log(`Final Total: ${finalTotal}`)
}

rl.question("Enter item to replace: ", function(itemToReplace){
    rl.question("Enter new item name: ", function(newItem){
        rl.question("Enter new item price: ", function(newPrice){
            rl.question("Enter new item quantity: ", function(newQty){
                rl.question("Enter discount percentage: ", function(discountPercent){
                    rl.question("Enter tax percentage: ", function(taxPercent){
                        runCheckout(itemToReplace, newItem, newPrice, newQty, discountPercent, taxPercent) 
                        rl.close()
                    })
                })
            })
        })
    })
})