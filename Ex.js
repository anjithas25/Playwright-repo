function sum1()
{
    let a=10;
    let b=10
    console.log(a+b)
}
sum1()
console.log('**************')

function sum2(a1,a2){
    console.log('the sum is', a1+a2)
}
sum2(20,20)

function sum3(x1,x2){
    let s1=x1*x2
    console.log('the total is', s1)
}
sum3(10,10)

function sum4(x3,x4){
    return x3*x4;
}
sum4(10,10)

function sum5(x5,x6){
    let a3=x5*x6
    return a3 
}
console.log(sum5(5,5))

console.log('************')

function sum6(x7,x8){
    let a4=x7*x8
    return a4
}
let res=sum6(2,2)
console.log(res)

console.log('************')
function Car(name1,name2,name3){
    console.log('My 1oth from', name1)
    console.log('My plus two from', name2)
    console.log('My degree from', name3)

}
Car('Carmel International School','AHSS','MGCP')
console.log('444444444444444')
function Car1(namex,namey,namez){
    return 'My school from'+ namex+ 
     '\nMy plus two from'+ namey+
     '\nMy degree from'+ namez;
}
let resu=Car1('Carmel International School','AHSS','MGCP')
console.log(resu)