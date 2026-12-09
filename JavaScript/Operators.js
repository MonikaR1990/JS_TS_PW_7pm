//Operators

//Arithmetic Operators (+, -, *, /, %)
//Assignment Operators (=, +=, -=, *=, /=)
//Comparision Operators (==, ===, !=, !==, <, >, <=, >=)
//Logical Operators ( &&, ||, !)
//Unary Operators (+, -, ++, --)
//Ternary Operators (? :)
//typeOf Operators

//Arithmetic Operators

let a = 10
let b = 20

console.log(a+b)
console.log(a-b)
console.log(a/b)
console.log(a*b)
console.log(a%b)

let c = 10

c += 5    //c = c + 5  //15

c -= 5    //c = c - 5  //10

c *= 5    //c = c * 5  //50

console.log(c)

//Comparision Operators

console.log(5==4) 

console.log(5=="5") 

console.log(5==="5")  //Strict Equal

console.log(5===4)

console.log(5!="5") 

console.log(5!=="5") //Strict Not Equal

console.log(5!==5)

console.log(5>5) //false
console.log(5>4) //true
console.log(5<4) //true
console.log(5<5) //false

console.log(5<=5) //true

console.log((5===5) && (5<=5) && (5==="5"))

console.log((5===5) || (5<5) || (5==="5"))


console.log(!true)
console.log(!false)

console.log(!1)  //1 ==> true 
console.log(!"Hello") //"Hello" (true)

console.log(!0) //0 is falsy value (false)
console.log(!null) //null is falsy value (false)

let x = +5 //unary plus
let y = -5 //unary minus

let z = 5

console.log(z++) //post increment

console.log(z)

console.log(z--) //post decrement   //6

console.log(z) 

console.log(++z) //pre increment  //6

console.log(z)

console.log(--z) //pre decrement  //5

console.log(z)

let age = 15
let hasVoterID = false

const result = (age>=18 && hasVoterID) ? "Eligible" : "Not Eligible"
console.log(result)

let color = "RED"

let signal = (color === "RED") ? "STOP" : "GO"
console.log(signal)

let m = 10
let n = 20

let max = (m>n) ? m : n
console.log(max)

let p;

console.log(typeof(max))
console.log(typeof("Monika"))
console.log(typeof(hasVoterID))

console.log(typeof(p))
