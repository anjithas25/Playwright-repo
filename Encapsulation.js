/*Encapsulation:- the encapsulated class and  its property are more Secure(data security/data hiding)
*/

 class Student{
    #mark=90  //private data
    getmark(){
        return this.#mark
    }
 }
const stud1=new Student()   
console.log(stud1.getmark())