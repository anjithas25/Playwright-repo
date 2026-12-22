/*
String is a primitive data type also it is known as sequeance of character
we can write a string in javascript enclosed with either a single quote or a double quote
*/
let a='helloworld'
let b="helloworld"

//String methods

//toLowerCse()=Convert to lowercase
let str='aNjIthA'
console.log(str.toLowerCase())
//toUpperCase()=convert to uppercase
let str1='anJItha'
console.log(str1.toUpperCase())
//trim()-removes space from begining or end
let str2='  anjitha  '
console.log(str2.trim())
//includes()-check whether a text exists
let str3= 'Automation Testing'
console.log(str3.includes('testing'))
console.log(str3.includes('Testing'))
//statswith()-checks begining of string
let str4='Helloworld'
console.log(str4.startsWith('he'))
console.log(str4.startsWith('He'))
//replace()-replace a text
let str5='Helloworld'
console.log(str5.replace('Hello','Hi'))
//charat()=returns the character at an index
let str6='Automation'
console.log(str6.charAt(5))
property
1//legth-to find the number of characters
let str7='Hi world'
console.log(str7.length)
