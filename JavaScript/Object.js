// let name = "Hari"
// let age = 12
// let price = 1000

let student = {              //lteral way
    name: "Mani",
    rollNo: 101,
    age: 12,
    "mobile number": 6768767868 
}

console.log(student)

let teacher = new Object()  //Constructor way

teacher.name = "Malar"
teacher.id = 101
teacher.subject = "Maths"

console.log(teacher)

//Access Object properties
//Dot notation
console.log(student.name)
console.log(student.age)


//Bracket Notation
console.log(student["rollNo"])
console.log(teacher["name"])
console.log(student["mobile number"])

//Add Properties to the Object

student.city = "Trichy"
student.state = "Tamil Nadu"
student["avg mark"] = 75

console.log(student)

//Update Object
student["mobile number"] = 9557845642
student.age = 15

console.log(student)

//Delete Property

delete student["avg mark"]
delete student.state

console.log(student)

let person = {
    name: "Ram",
    id: 297,
    age: 33,
    address: {                   //Nested Object
        city: "Trichy",
        state: "Tamil Nadu"
    },
    greet: function()
    {
        console.log(this.name) 
        console.log(this.age)  
    },
    skills: ["Java", "C", "C++", "Python"]
}

console.log(person.name)
console.log(person.address.city)
person.greet()
console.log(person.skills[2])




//array of object
let subjects = [
    {name: "Maths", sid: 10},
    {name: "Science", sid:22},
    {name: "Social", sid:23}
]

let animal = ["Dog", "Cat", "Rat"]

console.log(animal[1])

console.log(subjects[1].sid)

//Destructuring

//Destruring means extracting properies from an object and assiging them to variable


let car = {
    brand: "BMW",
    color: "Black",
    speed: 240,
    price: 5000000
}

console.log(car.speed)

let {brand, color, ...balanceProperties} = car      //Rest Opertor

console.log(brand)
console.log(color)
console.log(balanceProperties)
// console.log(price)
// console.log(speed)

let obj1 = {
    id: 101,
    name: "Hari"
}

let obj2 = {
    ...obj1,            //Spread Operator
    age: 19,
    city: "Madurai"
}

console.log(obj2)

let personKey = Object.keys(person)
console.log(personKey)

let personValues = Object.values(person)
console.log(personValues)

let personEntries = Object.entries(person)
console.log(personEntries)

// Object.freeze(obj2)  //no add, remove, update properties

// obj2.age = 22

// console.log(obj2)

Object.seal(obj2) //no add, remove, but update properties


obj2.age = 22
obj2.state = "tn"



console.log(obj2)










