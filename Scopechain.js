//Scope Chain:-If a varibale is not found in the current scope javascript looks in the outer scope then the next outer scope and so on until it reaches the gobal scope.
let name='John'
function outer(){
let age=20
function inner(){
let city='alappuzha'
console.log(name)
console.log(age)
console.log(city)
}
inner()
}
outer()  

//Nested Function:-a function inside another function.