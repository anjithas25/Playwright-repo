let colours=new Array("RED","BLUE","GREEN")
for(let i=0;i<colours.length;i++)
{
    console.log(colours[i])
}
console.log('****************')

//for of loop
for(let col of colours)
{
    console.log(col)
}
console.log('****************')
//Array iteration using forEach method
colours.forEach(function(clr){
    console.log(clr)
})
console.log('****************')
//forin method
for(let index in colours){
    console.log(index,colours[index])
}
console.log('****************')

//Map method:-Used to transform an array elements and creates a nw array.

let number=[1,2,3]
let double=number.map(num=>num*2)
console.log(double)
console.log('****************')