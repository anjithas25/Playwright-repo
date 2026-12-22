/*API:Act as a bridge  between users and the server.
Reponse code
1)200: ok /request successfull.
2)201: creates a new response.
3)204: no content
4)400: bad request(invaid request)
5)401: unauthorized
6)403: forbidden(restricted)
7)405: method not allowed
8)500: internal serer error
9)502: bad gateway(server pblm)
10)503: service unavailable
*/

import {test,expect} from '@playwright/test'
import { request } from 'node:http'
test('GET REQUEST - Fetch user',async({request})=>{
const response=await request.get('https://jsonplaceholder.typicode.com/users/1')
expect(response.status()).toBe(200)
const responsebody=await response.json()
console.log(responsebody)
})

test('POST REQUEST-Create user',async({request})=>{
const response=await request.post('https://jsonplaceholder.typicode.com/users',{
data:{
name:"ANJITHA.S",
EMAIL:'anu@gmail.com'
} 
})
expect(response.status()).toBe(201) 
})

test('PATCH REQUEST-Update partial user data',async({request})=>{
const response=await request.patch('https://jsonplaceholder.typicode.com/users/1',{
data:{
EMAIL:'updatedemail@gmail.com'
}
})
expect(response.status()).toBe(200)     
})

test('PUT REQUEST-Update ENTAIRE user data',async({request})=>{
const response=await request.put('https://jsonplaceholder.typicode.com/users/1',{
data:{
name:"Anu.S",
EMAIL:'anj@gmail.com'
}
})
expect(response.status()).toBe(200)
})

test('DELETE REQUEST-DELETE user data',async({request})=>{
const response=await request.delete('https://jsonplaceholder.typicode.com/users/1')
expect(response.status()).toBe(200)
})
