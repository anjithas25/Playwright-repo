//Closure:-A closure is function that remebers variables from its outer function after the outer function has finished executing.
function outer(){
let name='David'
function inner(){
console.log(name)
}
return inner
}
const x=new outer()
x()