//8. The Startup Payroll (Value Redistribution)
let employees = ['Khalid','Mike','Djanat']
let salary = [5000000,2500000,3000000]

console.log(`Payroll Reports\n`)
console.log(`1.${employees[0]} : ${salary[0]}`)
console.log(`2.${employees[1]} : ${salary[1]}`)
console.log(`3.${employees[2]} : ${salary[2]}\n`)

salary[0] = salary[0] - 50000
salary[1] = salary[1] + 50000
employees.push('Hassan')
salary.push(100000)

console.log(`Payroll Reports After salary change and new recrute\n`)
console.log(`1.${employees[0]} : ${salary[0]}`)
console.log(`2.${employees[1]} : ${salary[1]}`)
console.log(`3.${employees[2]} : ${salary[2]}`)
console.log(`4.${employees[3]} : ${salary[3]}\n`)

let donation = salary[3]
salary[0] = salary[0] + donation
employees.pop()
salary.pop()

console.log(`CEO's Final Balance\n`)
console.log(`1.${employees[0]} : ${salary[0]}`)




