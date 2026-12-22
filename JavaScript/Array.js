//Array ==> Array is a data structure which is used to store multiple values in a single variable. It is a collection of similar type of elements. It is a linear data structure. It is a fixed size data structure.

//It is based on index. index value starts from 0. It is a zero based index. It is a mutable data structure. It can store duplicate values. It can store heterogeneous values. It is a dynamic data structure. It can grow and shrink in size. It is an ordered collection of elements.


let names = ["Bala", "Hari", "Mani", "Kandan", "Ravi", "Kumar"] //literal way of creating an array

console.log(names[0])     //Bala
console.log(names[1])     //Hari
console.log(names[2])     //Mani
console.log(names[3])     //Kandan

console.log(names[2])


let numbers = new Array(10, 20, 30, 40, 50)  //constructor way of creating an array

console.log(numbers[0])   //10
console.log(numbers[1])   //20
console.log(numbers[2])   //30
console.log(numbers[3])   //40
console.log(numbers[4])   //50  

//length property is used to find the size of an array (total count of elements).

console.log(names.length)
console.log(numbers.length)

//CRUD Operations on Array (Create, Read, Update, Delete)

//Read Operation - To read the elements from an array we use index value.

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"]

console.log(fruits[1])
console.log(fruits[4])

//Update Operation - To modify the elemenets of an array

fruits[4] = "Guva"

console.log(fruits)

//Create Operation - To create new elements to an array

fruits.push('Cherry') //Add elements at the end of an array

console.log(fruits)

fruits.unshift('Papaya')  //Add an element at the beginning of an array

console.log(fruits)

fruits.push('Pine Apple')

console.log(fruits)


//Delete Operation

fruits.pop()        //Remove elements at the end of an array

fruits.shift()    //Remove elements at the first of an array

fruits.shift()

fruits.pop()
console.log(fruits)

//splice() and slice()

//splice() => this method used to add, remove, update elements from an array
//Original arry will be changed

let animals = ["Cat", "Dog", "Cow", "Monkey"]

console.log(animals)

animals.splice(2, 2)  //remove

//1 --> start index
//2 --> how many elements need to remove

console.log(animals)

animals.splice(0, 1, "Deer", "Donkey")  //Add elements

console.log(animals)

animals.splice(2, 0, "Buffalow")  //update elements


console.log(animals)


//slice() ==> this method is used to extrct the portion of an array and return array

let values = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]

let newValues = values.slice(2, 6)

console.log(newValues)
console.log(values)

//2 --> Start Index (Include)
//6 --> End Index (Exclude)

console.log(values.slice(5))
console.log(values.slice(1))
console.log(values.slice(-1))

//Iteration

for(let i = 0; i<values.length; i++)
{
    console.log(values[i])
}

//for...of

for(let n of values)
{
    console.log(n)
} 

for(let a of animals)
{
    console.log(a)
}   

console.log(values)

//find()

let firstFind = values.find(n=>n>50)  //Returns the first matching element
console.log(firstFind)  

let filterValue = values.filter(n=>n>50) ///Return all the matching elements from the array
console.log(filterValue)

let mapValue = values.map(n=>n*10)  //Transform each elements from an Array
console.log(mapValue)


//Destructing - ES6 feature

let superHeros = ["Spiderman", "Batman", "Superman", "Ironman"]


console.log(superHeros[1])

// let s1 = superHeros[0]
// console.log(s1)

// let s2 = superHeros[1]
// console.log(s2)

let [s1, s2, s3, s4] = superHeros

console.log(s1)
console.log(s2)
console.log(s3)
console.log(s4)

let [a1, a2] = animals

console.log(a1)
console.log(a2)

//Destruring means extracting values from an array and assiging them to variable

//Speread Operator

let arr1 = [1, 2, 3]
let arr2 = [...arr1, 4, 5, 6]

console.log(arr2)



let prices = [100, 200, 300, 400, 500, 600]

let [p1, p2, ...remaining] = prices  //Rest Operator

console.log(p1)
console.log(p2)
console.log(remaining)


