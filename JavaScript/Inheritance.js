class Animal                             //Parent Class
{
    eat()
    {
        console.log("Eating")
    }
    sleep()
    {
        console.log("Sleeping")
    }

}

class Dog extends Animal                                   //Child Class
{
    bark()
    {
        console.log("Barking")
    }
}

class Puppy extends Animal
{
    play()
    {
        console.log("Playing")
    }
}

class Cat extends Animal
{
    meow()
    {
        console.log("Meowing")   
    }
}

class Lion extends Animal
{
    roar()
    {
        console.log("Roaring")
    }
}



let d = new Dog()
d.eat()
d.sleep()
d.bark()

class LoginPage
{
    login()
    {
        console.log("Login Successful")
    }
}


class Forest
{
    
}