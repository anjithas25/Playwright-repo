//Inheritance:-Achieving the property of one class to another class.

class Animal{
    eat()
    {
    console.log('Animal is eating')
    }
}

class Dog extends Animal{
    bark()
    {
    console.log('The dog is barking')
    }
}
const dog1=new Dog()
dog1.bark()
dog1.eat()


console.log('**************new example***************')
class Vegetable{
    veg()
    {
        console.log('The vegetable is Tomato')
    }
}

class Fruits extends Vegetable{
    fru()
    {
      console.log('The fruits is orange')
    }
}

const good=new Fruits()
good.fru()
good.veg()
