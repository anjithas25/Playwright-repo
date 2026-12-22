/*CONDITIONAL STATEMENTS- Are used to execue different block of code based on a condition> There are 4 types od statements
 1.if
 2.if else
 3.if elseif else
 4.switch
*/
 
 /*
 if
 syntax:-
 
 if(condition)
 {
 statements
 }
 if statements checks a condition,if the condition is true the statemts inside the block are executed.
 if the conditions are false the statements are skipped
 */

 //VOTING ELEGIBILITY
let age=20
if(age>=18)
{
    console.log('elegible to vote')
}
console.log('*********')

let num1=20
if(num1>0)
{
    console.log('Positive')
}
console.log('*********')

//Even number
let num2=20
if(num2%2==0)
{
console.log('even number')
}

//Chcek Username
let Username='admin'
if(Username=='admin')
{
    console.log('WELCOME ADMIN')
}
console.log('*********')

//Loan Elegibity
let sal=40000
if(sal>=35000)
{
    console.log('Elegible for loan')
}
console.log('*********')

/*
if else-is a decision making statement,it excutes one block when the condition is true, and another block when the condition is false
syntax-
if(condition)
{
statements
}
else
{
statements    
}
*/

//VOTING ELEGIBILITY

let age1=20
if(age1>=18)
{
console.log('Elegible for voting')
}
else
{
console.log('Not Elegible for voting')
}
console.log('*********')

let age2=17
if(age2>=18)
{
 console.log('Elegible for voting')   
}
else
{
 console.log('Not Elegible for voting')   
}
console.log('********')

//check number is even or odd 
let num3=10
if(num3%2==0)
{
    console.log('The number is even')
}
else
{
    console.log('The number is odd')
}
console.log('********')

let num4=13
if(num4%2==0)
{
 console.log('The number is even')   
}
else
{
    console.log('The number is odd')
}
console.log('********')

let a=10
let b=20
if(a>b)
{
    console.log('The a is greater than b')
}
else
{
    console.log('The b is greater than a')
}
console.log('**************')

//Check Password
let pass='admin123'
if(pass=='admin123')
{
    console.log('Login successfull')
}
else
{
    console.log('Invalid password')
}
console.log('**************')

let pass1='admin123'
if(pass1=='admin123')
 {
    console.log('Login successfull')
}
else
{
    console.log('Invalid password')
}
console.log('**************')

let pass2='admin123'
if(pass2=='admin1235')
 {
    console.log('Login successfull')
}
else
{
    console.log('Invalid password')
}
console.log('**************')  

//Divisible by 5
let div=30
if(div%5==0)
{
    console.log('30 is divisible by 5')
}
else
{
   console.log('30 is not divisible by 5')  
}
console.log('**************') 

let div1=23
if(div1%5==0)
{
    console.log('23 is divisible by 5')
}
else
{
   console.log('23 is not divisible by 5')  
}
console.log('**************')  

/*if elseif else - is used to check multiple condition.Javascript execute condition from top to bottom and 
excutes the block of the first true condition. 
if none of the conditions are true 'else' block is excuted.

SYNTAX: 
if(condition)
{
statements
}
else if(condition)
{
statements
}
else if(condition)
{
statemets
}
else
{
 statements 
}

*/

//Largest of two numbers

let b1=20
let b2=50
if(b1>b2)
{
console.log('The b1 is greater')
}
else if(b2>b1)
{
console.log('The b2 is greater')
}
else
{
console.log('Both are equal')    
}
console.log('*********')

let b3=40
let b4=20
if(b3>b4)
{
    console.log('The b3 is greater')
}
else if(b4>b3)
{
console.log('The b4 is greater')
}
else
{
console.log('Both are equal')    
}
console.log('*********')

let b5=40
let b6=40
if(b5>b6)
{
    console.log('The b5 is greater')
}
else if(b6>b5)
{
console.log('The b6 is greater')
}
else
{
console.log('Both are equal')    
}
console.log('*********')


//Positive,Negative or ZERO
let v1=10
if(v1>0)
{
    console.log('The v1 is Positive')
}
else if(v1<0)
{
    console.log('The v1 is Negative')
}
else
{
   console.log('The v1 is Zero') 
}
console.log('*********')

let v2=-1
if(v2>0)
{
    console.log('The v2 is Positive')
}
else if(v2<0)
{
    console.log('The v2 is Negative')
}
else
{
   console.log('The v2 is Zero') 
}
console.log('*********')

let v3=0
if(v3>0)
{
    console.log('The v3 is Positive')
}
else if(v3<0)
{
    console.log('The v3 is Negative')
}
else
{
   console.log('The v3 is Zero') 
}
console.log('*********')

//Role login
let r='admin'
if(r='admin')
{
    console.log('Admin login successfully')
}
else if(r='student')
{
  console.log('Student login successfully')
}
else
{
console.log('Guest login successfully')
}
console.log('*********')

//DAY TYPE

let day1 = 'saturday'
if (day1 === 'saturday')    
{
    console.log('Saturday is weekend')
}
else if (day1 ==='sunday') 
{
    console.log('Sunday is weekend')
}
else 
{
    console.log('weekday')
}

console.log('*********')


let day2 ='Monday'
if (day2 ==='Sunday')    
{
    console.log('Sunday is weekend')
}
else if (day2 ==='saturday') 
{

    console.log('saturday is weekend')
}
else 
{
    console.log('weekday')
}

console.log('*********')


//AND operator-returns true if both condition are true
//OR Operator -true when either one of the condition is true
//AND eg:--
let mark=75
let atten=80
if(mark>=40 && atten>=75)
{
    console.log('she is elegible')
}
else
{
 console.log('she is not elegible')
}
console.log('*********')

let mark1=39
let atten1=80
if(mark1>=40 && atten1>=75)
{
    console.log('she is elegible')
}
else
{
 console.log('she is not elegible')
}
console.log('*********')

//OR eg:-
let id=true
let halltick=false
if(id||hallticket)
{
    console.log('allowed')
}
else
{
  console.log('not allowed')  
}
console.log('*********')

let id1=false
let hall=false
if(id1||hall)
{
  console.log('allowed')  
}
else
{
  console.log('not allowed')  
}
console.log('*********')

/*SWITCH - Is a conditional statements in java script is used to execute one block of code from multiple possible cases based on the value of an expression.
SYNTAX:
switch(expression)
{
    case value1:
    code
    break
    
    case value2:
    code
    break

    case value3:
    code
    break
   

    default:
    code
}
*/




//eg:- 

console.log('*********Print day************')

let day=3
switch(day)
{
    case 1:
    console.log('Monday')
    break

    case 2:
    console.log('Tuesday')
    break

    case 3:
    console.log('Wednesday')
    break

    case 4:
    console.log('Thursday')
    break

    case 5:
    console.log('Friday')
    break

    case 6:
    console.log('Saturday')
    break

    case 7:
    console.log('Sunday')
    break
    

    default:
    console.log('INVALID')  
}

console.log('*********Print Grade************')

let grade1='a'
switch(grade1)
{
    case 'a':
    console.log("Excellent")
    break

    case 'b':
    console.log("VERYGOOD")
    break

    case 'c':
    console.log("GOOD")
    break

    default:
    console.log("Fail")
   

}

console.log('*********Print Operations************')

let nu1=200,nu2=100
let oper='+'
switch(oper)
{
    case '+':
    console.log(nu1+nu2)
    break

    case '-':
    console.log(nu1-nu2)
    break

    case '*':
    console.log(nu1*nu2)
    break

    case '/':
    console.log(nu1/nu2)
    break

    default:
    console.log("Invalid calculation")
    break
}

console.log('*********')

 let nu3=200,nu4=500
 let oper1= '*'
 switch(oper1)
 {
    case '+' :
    console.log(nu3+nu4)
    break

    case '-' :
    console.log(nu3+nu4)
    break


    case '*':
    console.log(nu3*nu4)
    break

    default:
    console.log('Invalid')

 }

 console.log('*********')

 let nu5=21,nu6=46
 let oper2= '/'
 switch(oper2)
 {
    case '+' :
    console.log(nu5+nu6)
    break

    case '-' :
    console.log(nu5-nu6)
    break


    case '*':
    console.log(nu5*nu6)
    break

    case '/':
    console.log(nu5/nu6)
    break

    default:
    console.log('Invalid Calculation')

 }
 
 console.log('*********')