/* Jumbing Statements: are the statements that change the normal flow of execution of a program
Mainly 3 types:
1)Break
2)Continue
3)Return
*/


//Break:- Is used to immediately stop a loop or switch statements

for(let i=1;i<=5;i++)
{
    if(i==3)
    {
        break
    }
    console.log(i)
}


console.log('************')


//Continue :-is used to skip the current iteration and move to next iteration.

for(let i=1;i<=5;i++)
{
    if(i==3)
    {
        continue
    }
    console.log(i)
}

//Return :- is mainly used inside a function to return a value and stop the execution of the function.
