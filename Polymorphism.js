/*
Polymorphism(many forms):- Same method doing different actions in  different places
*/
class Addition{
    calculation(){
        console.log('Doing addition of numbers')
    }
}

class Multiplicaton extends Addition{
    calculation(){
    console.log('Doing Multiplicaton of numbers')
    super.calculation()    
    }
}

class Division extends Addition{
    calculation(){
    console.log('Doing division of numbers')  
    super.calculation()  
    }
}

const mul= new Multiplicaton()
mul.calculation()
const div=new Division()
div.calculation()
