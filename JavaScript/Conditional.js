//simple if

if(5==="5")
{
    console.log("Hello")
}

//if...else

if(5==="5")
{
    console.log("Hello")
}
else
{
    console.log("Hiii...")
}

//if...else..if (Multiple Condition Check)

let mark = 22

if(22<=100 && 22>=85)
{
    console.log("Grade A")
}  
else if(22<=84 && 22>=75)
{
    console.log("Grade B")
}
else if(mark<=74 && 22>=65)
{
    console.log("Grade C")
}
else if(mark<=64 && 22>=55)
{
    console.log("Grade D")
}
else if(mark<=54 && 22>=35)
{
    console.log("Grade E")
}
else
{
    console.log("Fail")
}

let amount = 5000

if(amount>=10000)
{
    console.log("20% Discount")
}
else if(amount>=5000)
{
    console.log("10% Discount")
}
else if(amount>=2000)
{
    console.log("5% Discount")
}
else
{
    console.log("No")
}

//Nested If

let age = 13
let hasVoterID = false

if(age>=18)
{
    if(hasVoterID)
    {
        console.log("Able to Vote")
    }
    else
    {
        console.log("Voter ID Must")
    }
}
else
{
    console.log("Not Eligible for Vote")
}

//Switch Case

let day = 8

switch(day)
{
    case 1:
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday")
        break
    case 3:
        console.log("Wednesday")
        break
    case 4:
        console.log("Thursday")
        break
    case 5:
        console.log("Friday")
        break
    case 6:
        console.log("Saturday")
        break
    case 7:
        console.log("Sunday")
        break
    default:
        console.log("Wrong Day")
}

let color = "Red"

switch("color")
{
    case "Green":
        console.log("GO")
        break
    case "Red":
        console.log("STOP")
        break
    case "Orange":
        console.log("READY")
        break
    default:
        console.log("Wrong Color")
}

let num1 = 20
let num2 = 10

let op = "/"

switch(op)
{
    case "+":
        console.log(num1+num2)
        break
    case "-":
        console.log(num1-num2)
        break
    case "*":
        console.log(num1*num2)
        break
    case "/":
        console.log(num1/num2)
        break
    default:
        console.log("Wrong Operator")
}

