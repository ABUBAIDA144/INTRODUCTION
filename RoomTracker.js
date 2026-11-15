//You are building an emergency room tracker.

let patientNames = ['Mike Whites','Abrah Jones','aline Mickson']
let patientAges = [23,30,25]
let urgencyLevel =['Moderate','Low','Urgent']

console.log(`Patient Records\n`)
console.log(`1.${patientNames[0]}: ${patientAges[0]}years old : Urgency=${urgencyLevel[0]}`)
console.log(`2.${patientNames[1]}: ${patientAges[1]}years old : Urgency=${urgencyLevel[1]}`)
console.log(`3.${patientNames[2]}: ${patientAges[2]}years old : Urgency=${urgencyLevel[2]}\n`)

patientNames.unshift('Robert Kay')
patientAges.unshift('54')
urgencyLevel.unshift('Critical')

console.log(`The Records after critical patient\n`)
console.log(`1.${patientNames[0]}: ${patientAges[0]}years old : Urgency=${urgencyLevel[0]}`)
console.log(`2.${patientNames[1]}: ${patientAges[1]}years old : Urgency=${urgencyLevel[1]}`)
console.log(`3.${patientNames[2]}: ${patientAges[2]}years old : Urgency=${urgencyLevel[2]}`)
console.log(`4.${patientNames[2]}: ${patientAges[3]}years old : Urgency=${urgencyLevel[3]}\n`)

patientNames.shift()
patientAges.shift()
urgencyLevel.shift()

urgencyLevel[2] = 'Critical'

console.log(`Updated Patient Records\n`)
console.log(`1.${patientNames[0]}: ${patientAges[0]}years old : Urgency=${urgencyLevel[0]}`)
console.log(`2.${patientNames[1]}: ${patientAges[1]}years old : Urgency=${urgencyLevel[1]}`)
console.log(`3.${patientNames[2]}: ${patientAges[2]}years old : Urgency=${urgencyLevel[2]}\n`)