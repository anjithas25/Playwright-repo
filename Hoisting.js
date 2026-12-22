//Hoisting:-You can use a variable or a function before they are declared.

//Variable Hoisting

//var[Strategies]- It allows complete hoisting
/*console.log(a)
var a=10
console.log(a)
*/


//let & const[Strategies]- It Does not allows hoisting-Temperol dead zone(TDZ)

/*console.log(b)
let b=20
console.log(b)
*/


//funtion Hoisting:-It allows complete hoisting

console.log('****FUNCTION HOISTING****')
greet()
function greet(){
    console.log('HELLOW')
} 