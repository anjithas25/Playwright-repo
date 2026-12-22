//This keyword: is used to refer current class properties.
//Super keyword: is used to refer immediate parent class property.

const person={
    name:'ANJITHA',
    greet(){
        console.log(this.name)
    }
}
person.greet()