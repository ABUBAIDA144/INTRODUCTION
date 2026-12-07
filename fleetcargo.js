const readLine = require("readline")
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

let truckAItems = ["Laptops", "Monitors", "Keyboards"]
let truckAWeights = [30, 40, 20] 
let truckBItems = ["Desks", "Chairs"] 
let truckBWeights = [100, 60]
function rebalanceFleet(packagingWeight) {
  
  let repackedItem = truckAItems.pop()
  let repackedWeight = truckAWeights.pop() + packagingWeight

  let allItems = truckAItems.concat(truckBItems)
  let allWeights = truckAWeights.concat(truckBWeights)

  allItems.unshift(repackedItem)
  allWeights.unshift(repackedWeight)

  let lastIndex = allWeights.length - 1
  let halfWeight = allWeights[lastIndex] / 2

  allWeights[lastIndex] = allWeights[lastIndex] - halfWeight
  allWeights[1] = allWeights[1] + halfWeight

  console.log(`Final Items: ${allItems.join(" -> ")}` );
  console.log(`Weight at index 0: ${allWeights[0]}`);
  console.log(`Weight at index 1: ${allWeights[1]}`);
  console.log(`Weight at last index: ${allWeights[lastIndex]}`);
}
rl.question("Enter a packaging weight: ", function(packagingWeight){
    rebalanceFleet(packagingWeight)
    rl.close()
})