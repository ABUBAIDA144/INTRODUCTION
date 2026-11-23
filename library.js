//The Library Penalty (Tracking borrowed books)
let books = ['APEX','REVEALING','Co-Existence']
let borrowers = ['Baider','Hassan','Alia']
let fines =[3490,2300,5000]

console.log('Library Reports\n')
console.log(`${books[0]} : ${borrowers[0]} : ${fines[0]} Frw fine`)
console.log(`${books[1]} : ${borrowers[1]} : ${fines[1]} Frw fine`)
console.log(`${books[2]} : ${borrowers[2]} : ${fines[2]} Frw fine\n`)

books.unshift('BUSINESS')
borrowers.unshift('Ali')
fines.unshift(0)

books.pop()
borrowers.pop()
fines.pop()

console.log('Updated Library Reports after adding and removing borrowers\n')
console.log(`${books[0]} : ${borrowers[0]} : ${fines[0]} Frw fine`)
console.log(`${books[1]} : ${borrowers[1]} : ${fines[1]} Frw fine`)
console.log(`${books[2]} : ${borrowers[2]} : ${fines[2]} Frw fine\n`)

fines[fines.length-1] = fines[fines.length-1] * 2
fines[1] = fines[1] + fines[0]
fines[1] = 0

console.log('Updated Library Reports after payments\n')
console.log(`${books[0]} : ${borrowers[0]} : ${fines[0]} Frw fine`)
console.log(`${books[1]} : ${borrowers[1]} : ${fines[1]} Frw fine`)
console.log(`${books[2]} : ${borrowers[2]} : ${fines[2]} Frw fine\n`)