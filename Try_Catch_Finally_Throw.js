function divide(a,b){
    if(b==0){//javascript consider anything divided by 0 as infinite.
    throw new Error("Can't divide by zero")
    }
    return a/b
}
try{
    console.log(divide(10,0))
}
catch(x){
    console.log(x.message)

}
finally{
    console.log("Execution completed")
}