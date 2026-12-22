console.log('******PUSH METHOD*********')
let number=[]
number.push(10)
number.push(20)
number.push(30)
console.log(number)

console.log('******FILTER METHOD*********')

let num=[10,20,30,40,50]
console.log(num.filter(num1=>num1>20))

console.log('******FIND METHOD*********')

console.log(number.find(num2=>num2>20))
//find method always return a single value.

console.log('******SHIFT METHOD*********')
//to delete a first element of an array.
number.shift()
console.log(number)

console.log('*****INCLUDES METHOD*********')
//CHECK WHETHER ELEMENT IS PRESENT OR NOT
console.log(number.includes(20))
console.log('**************')
console.log(number.includes(50))
console.log('**************')
console.log('*****indexOf METHOD*********')
//to return the index of an element.
console.log(number.indexOf(20))

console.log('*****REVERSE METHOD*********')
//To print an array in reverse
number.reverse()
console.log(number)
