/*A looping javascript is a control statements that repeatdly excutes a block of codes as long as a specified condition is satisfied.
There ARE 3 LOOP statements
1)forloop
2)while loop
3)dowhile loop

1)for loop

syntax:


for(initialization;condition;increament/decreament)
{
code to execute
}
*/

console.log("***Hellow***")

for(let i=1;i<=5;i++)
{
    console.log('Helloworld')
}

 console.log("******")

console.log("***************1-10******************")

for(let i=1;i<=10;i++)
{
    console.log(i)
}

console.log("******")

console.log('************EVEN*******************')

for(let i=1;i<=10;i++)
{
    if(i%2==0)
        {
            
         console.log(i)

        }
    
}

console.log('************ODD***********************')
//print ODD number b/w 1 to 10

for(i=1;i<=10;i++)
{    
 if(i %2 !==0)
 {
     console.log(i)
 }
}

//find the sum of all even numbers b/w 1 to 10

console.log('**SUM of EVEN numbers**')

let sum=0
for(i=1;i<=10;i++)
{
    
    if(i%2==0)
    {
     sum=sum+i  
    }
}
console.log(sum)

//Sum of all numbers from 1 to 10
console.log('**SUM of ALL numbers**')

let sum1=0
for(i=1;i<=10;i++)
{
 sum1=sum1+i
}
console.log(sum1)


/*whileloop:-- is used to repeatldly excecute as logn as a condition is true
syntax:
while(condition)
{
code
increament
}
*/


//print 1 to 5
console.log('*******PRINT 1-5*******')


let i1=1
while(i1<=5)
{
    console.log(i1)
    i1++
}

/*dowhile Loop:-
syntax:
do
{
code
}
while(condition)
*/


console.log('*********Print 1-5************')

let i2=1
do{
    console.log(i2)
    i2++
}
while(i2<=5)

console.log('**************')

/*

Difference between for,while and dowhile

1)condition check
for-before execution
while-before execution
dowhile-after execution

2)Minimum execution
for-Zero time
while-Zero
dowhile-one time

3)Initialization
for-Inside the loop
while-Before loop
dowhile-Before loop

4)Incrementation
for-Inside the loop declaration
while-Inside the loop body declaration
dowhile-Inside the loop body declaration

*/



for(i4=1;i4<=5;i4++){
    console.log('anjitha')
} 