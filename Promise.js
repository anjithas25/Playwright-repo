//PROMISE:is an object that represents the eventual completion or failure of an asynchronous operation and its resulting Value.


const pro=new Promise((resolve,reject)=>{
    let success=false
    if(success){
        resolve("Login Sucessfull")
    }        
    else{
        reject("Login failed")
    }
}) 
pro.then(result=>console.log(result))
.catch(error=>console.log(error))
.finally(()=>console.log("Execution completed"))




