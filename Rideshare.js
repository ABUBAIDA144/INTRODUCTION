//Track active taxi rides (passengers, distances (in km), and fares (in RWF). 
let passengers = ['Tracy','Emma','Yasin']
let distances = [23,12,5]
let fares = [12000,7800,4500]

console.log(`Taxi ride reports`)
console.log(`${passengers[0]} : ${distances[0]} : ${fares[0]}`)
console.log(`${passengers[1]} : ${distances[1]} : ${fares[1]}`)
console.log(`${passengers[2]} : ${distances[2]} : ${fares[2]}\n`)

fares[1]=fares[1] + 500
passengers.shift()
passengers.shift()
fares.shift()

passengers.push('Muhammad')
distances.push(8)
fares.push(9000)

let splitfare = fares[0] / 2
fares[0] = fares[0] - splitfare
fares[2] = fares[2] + splitfare

console.log(`Updated Taxi ride reports\n`)
console.log(`${passengers[0]} : ${distances[0]} : ${fares[0]}`)
console.log(`${passengers[1]} : ${distances[1]} : ${fares[1]}`)
console.log(`${passengers[2]} : ${distances[2]} : ${fares[2]}\n`)