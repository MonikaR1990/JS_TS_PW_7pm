console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")

//Looping is the proceess do the task repeteadly until the condition becomes false

//for
//while loop
//do-while loop

for(let i = 1; i<=5; i++)
{
    console.log(i)
}

for(let i = 1; i<=10; i++)
{
    console.log("Hello")
}

for(let i = 2; i<=100; i+=2)
{
    console.log(i)
}

for(let i = 1; i<=10; i+=2)
{
    console.log(i)
}
//When you know the iteration count ==> for loop

for(let i = 1; i<=100; i++)
{
    console.log(`Notification send to user: ${i}`)
}

let n = 5
for(let i = 1; i<=10; i++)
{
    //console.log(i + "X" + n + "=" + i*n)
    console.log(`${i}X${n}=${i*n}`)
}
//While loop

let i = 6

while(i<=5)
{
    console.log(i)
    i++
}

let attempt = 0;
let isPinCorrect = false

while(attempt<3 && !isPinCorrect)
{
    console.log("Enter Pin")
    attempt++
}   

console.log("your account is locked")

// let status = "Processing"
// while(status === "Processing")
// {
//     console.log("Checking Report Status...")
// }


//do-while

let j = 6

do
{
    console.log(j)
    j++
} while(j<=5)

const prompt = require("prompt-sync")()

let pin;

do
{
    pin = prompt("Enter Your Pin")
    if(pin !== "1234")
    {
        console.log("Incorrect Pin")
    }
} while(pin !== "1234")

console.log("Account Opened")


