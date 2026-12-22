//Poly = many
//Morph = forms

//1. Method Overloading - Same method name with different parameters (no in javascript)
//2. Method Overriding - Same method name with same parameters in parent and child class


class Animal
{
    sound()
    {
        console.log("Animal makes a sound")
    }
}

class Dog extends Animal
{   
    sound()
    {
        console.log("Dog barks")
    }
}

let a = new Animal()
a.sound()

let d = new Dog()
d.sound()
