//Callback:IS A FUNCTION THAT PASSED AS AN ARGUMENT TO ANOTHER FUNCTION AND IT IS EXECUTED LATER
function greet(name){
    console.log("Hellow "+name)
}
function user(callback){
    let user='Anjitha'
    callback(user)
}
user(greet)

//Callback Hell:-Creating more than one call back in a scenario also known as pyramid of doom.