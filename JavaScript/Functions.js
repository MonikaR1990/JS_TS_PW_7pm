//Functions is a block of code which perform a specfic task. you can use anywhere 

greet()

//Named Functions
function greet()             //function definition //Function without pararmeter
{
    console.log("Hello..Welcome...")
}

greet()  //Function Call

greet()

greet()


function greetings(name)  //function with parameter
{
    console.log("Hello " + name)
}

greet()

greetings("Bala")

greetings("Mani")

greetings("Ram")

function add(a, b)
{
    console.log(a+b)
}

add(5, 7)

add(7, 8)

function login(username, password)
{
    if(username === "Admin" && password === "admin@123")
    {
        console.log("Login Success")
    }
    else
    {
        console.log("Login Failed")
    }
}

login("Admin", "admin@123")

function sum(a, b)
{
   console.log(a+b);   
}

console.log(sum(5, 5))   //10

let result = sum(5, 5)

console.log(result)

function salaryCalculation(basic, hra, allowance)
{
    let salary = basic + hra + allowance
    return salary
}

let bonus = 2000

console.log(salaryCalculation(10000, 5000, 3000) + bonus)

let updatedSalary  = salaryCalculation(10000, 5000, 3000) + bonus
console.log(updatedSalary)

function message(name)
{
    return name
}   

let ename = message("Mani") + "kandan"
console.log(ename)

//anonymous function

// sendMessage()

// let sendMessage = function ()
// {
//     console.log("Hello")
// }

// sendMessage()


let sendMessage = function ()
{
   return "Hello"
}

console.log(sendMessage())

let name = "Monika"
let age = 34
let isPresent = true


let sname = "Mani"  //Global Variable

function display()
{
    let sage = 25    //Local Variable
    console.log(sname)
    console.log(sage)
}

display()

console.log(sname)
//console.log(sage)