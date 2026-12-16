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

let stud2 = new Student("Ram", 102, 16)
stud2.displayStudentDetails()

let stud3 = new Student("Babu", 103, 18)
stud2.displayStudentDetails()



