/*Module:- it is a mechanism used to transfer the properties of one file to another.
Uses of modules
1)Reusability of code
2)organize code
3)Avoid duplicate code
4)Easily Maintainable for large scale projects.

Two types of modules
1)Common JS module(Old Version)
----------------------------------------------------
EXAMPLE :-

math.js
----------

function add(a,b){
return a+b
}
module.exports=add      //export keyword is used for exporting

app.js
---------

const add = require('./math.js')     //require keyword is used for importing
console.log(add(10,5))


2)ES MODULE(Latest)
------------------------------------------------
example:-

math.js
----------

export function add(a,b){         //require keyword is used for exporting
return a+b
}

app.js
---------

import{add} from './math.js'       //import keyword is used for importing
console.log(add(10,5))
*/

/*Multiple functions
-----------------------

examples:-

math.js
----------

export function add(a,b){
return a+b
}
export function div(c,d){
return c/d
}

app.js
---------

import{add,div} from './math.js'       // 1ST METHOD
console.log(add(10,5))


app.js
---------

import{add} from './math.js'          //2nd METHOD
import{div} from './math.js'
console.log(add(10,5))
*/