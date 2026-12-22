/*Class-it is a blueprint or a templete used to create an object.
Object-it is an instance of class.

syntax-
class ClassName
{

}
*/
//EG:-
class Car
{
 constructor(brand,colour)
 {
    this.brand=brand
    this.colour=colour
 }
}
const car1=new Car('hundai','red')//ES6 class format (object creation)
console.log(car1)
