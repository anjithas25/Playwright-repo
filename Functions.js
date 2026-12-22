/*A function in javascript  is a block of reusable code that performs a specific task
Instead of writing the same code multiple times we can write it once inside a function and call it whenever needed 
Functions in javascript are used to organise a code,avoid code repetition,reuse code ,perform specific task,accept parameters and return results.
Type of Functions

1)Non Parameterised Function
2)Parameterised Functions
3)Function with return type
4)Arrow Functions
5)Annonymous Function


*/
//1)Non Parameterised Function- A Non Parameterised Function is function that does not accept any parameters.
/*Syntax:-
function functionName()
{
}
functionName()
*/
function display() //function declaration
{
  console.log('Good mng')  
}
display()
display()

/*
Dispaly:-It is the function name
():- its is the paranthesis bracket/function bracket
{}:-is the function body
display():-is the function call/invoking

console.log('**********student Details*******')
function details()
{
  console.log('NAME:Anjitha')
  console.log('AGE:29') 
  console.log('COURSE:Playwrite') 

}
details()

console.log('*********')

console.log('**********Sum of two numbers*******')

function sum()
{
 let a=10
 let b=20
 console.log(a+b)
}
sum()

//2)Non Parameterised Function with return type
/*
syntax-
function functionName()
{
return value
}
*/
console.log('**********print name*******')
function printName()
{
    return 'Anjitha'
}
let name=printName()
console.log(name)
console.log(printName())

console.log('**********Sum of two numbers*******')

function addition()
{
    let a1=20
    let b1=20
    let c1=a1+b1
    return c1
}
console.log(addition())

/*3)Parameterised Function-A Parameterised Function is a function that accept one or more parameters as inputs.
The parameters are written inside the parathensis.
syntax:-
Functions functionName(parameter1,prarameter2,.......)
{
}
functionName(argument1,argument2,.....)
*/ 

console.log('**********Greeting*******')
function greet(name)
{
  console.log('Good Morning' + name)
}
greet('Anjitha')

console.log('**********Multiplicaton*******')
function multiplication(x1,x2)
{
  let mul=x1*x2
  console.log('The product is '+ mul)
}
 multiplication(10,10)

 //2) Parameterised Function with return type

 function division(y1,y2)
 {
   return y1/y2
 }
 console.log(division(10,2))

 /*
 Arrow Function :-it is shorthand methods is used for writing a function
 */
const name1=()=>
{
  console.log('Anjitha')
}
name1()

console.log('**********Add numbers*******')

const addition1=(q,w)=>
  {
    
  console.log(q+w)
  }
addition1(2,4)
console.log('*********')
/*what is runtime environment-node 
what is use of break-stop a loop
what is use of contionue:
what is diff types of datatype: primitive {eg:},non primitive
types of keyword for declraing variable:var,let,const*/

console.log('**********Default parameter in Function*******')

function visit(name="guest")
{
  console.log('Hellow '+name)
}
visit()

console.log('*********')
console.log('*********')

function sum1()
{
  let a1=12
  let b1=20
  let c1=a1+b1
  console.log(c1)
}
sum1()