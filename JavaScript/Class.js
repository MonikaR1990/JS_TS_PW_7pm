//OOPS

//Class
//Object

//Inheriance
//Polymorphism
//Abstraction
//Encapsulation

//Class is a blueprint which is used to create objects
//Class consists of properties(variables) and methods(functions)

//this is a reference of current object

class Hotel
{
    //Properties or Variables
    tea = 15
    coffee = 20
    // constructor()   //default constructor
    // {

    // }
    //Methods
    displayRate() 
    {
        console.log(this.tea)
        console.log(this.coffee)
    }
}


//let obj = new classname() Object creation syntax

let server1 = new Hotel()    //Hotel() ==> constructor
server1.displayRate()
console.log(server1.tea)
console.log(server1.coffee)

server1.tea = 20
server1.coffee = 25

server1.displayRate()

let server2 = new Hotel()
server2.displayRate()

let server3 = new Hotel()
server3.displayRate()

//Constructor is a special method which is used to initialize object values, whenever the object create the constructor is called first

class Student
{
    //Properties
    constructor(name, rollNo, age)
    {
        this.name = name          //current object name = name
        this.rollNo = rollNo
        this.age = age 
    }

    //Method
    displayStudentDetails()
    {
        console.log(this.name)
        console.log(this.rollNo)
        console.log(this.age)
    }
}

let stud1 = new Student("Mani", 101, 17) //constructor called first
stud1.displayStudentDetails()

console.log(stud1)
console.log(stud1.name)

let stud2 = new Student("Ram", 102, 16)
stud2.displayStudentDetails()

let stud3 = new Student("Babu", 103, 18)
stud2.displayStudentDetails()

class BankAccount
{
    //Properties
    constructor(accountNumber, accountHolder, balance)
    {
        this.accountNumber = accountNumber
        this.accountHolder = accountHolder
        this.balance = balance  //6000
    }

    //Methods
    deposit(amount)
    {
        if(amount>0)
        {
            this.balance = this.balance + amount
            console.log(`Amount Deposited Rs.${amount}`)
        }
        else
        {
            console.log("Invalid Deposit Amount")
        }
    }
    withdraw(amount)
    {
        if(amount<=this.balance)
        {
            this.balance = this.balance - amount
            console.log(`Amount Withdrawn: ${amount}`)
        }
        else
        {
            console.log("Insufficient Balance")
        }
    }
    showBalance()
    {
        console.log(`Balance: ${this.balance}`)
    }
}

let ba1 = new BankAccount("ICICI67876876", "Bala", 5000)
ba1.deposit(5000)
ba1.showBalance()
ba1.withdraw(4000)
ba1.showBalance()

let ba2 = new BankAccount("KVB1798798", "Hari", 2000)
ba2.deposit()

let empName = "Salma"

empName = 100;


console.log(empName)



