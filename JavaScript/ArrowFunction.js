let greet = ()=> console.log("Hello..Welcome")

greet()

let greetings = name=>console.log(name)

greetings("Hello")

let sum = (a, b)=>console.log(a+b)

sum(6, 6)



let login = (username, password)=>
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

login("admin", "admin123")


let getMsg = ()=> {
    return "Good Morning"
}

console.log(getMsg())

// let add = (a, b) => {  
//     return a+b                      //explcit return
// }

// console.log(add(5, 7))

let add = (a, b) => a+b       //implicit return

console.log(add(7, 7))

let salaryCalculation = (basic, hra, allowance)=>basic + hra + allowance


console.log(salaryCalculation(10000,20000, 3000))



