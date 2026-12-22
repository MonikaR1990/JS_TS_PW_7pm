//DOM ==> Document Object Model

//Root tag --> html 
//head and body tag
//tag name
//attributes and its values
//visible text

//tagname + attribute + value + visible text ==> element

let heading = document.getElementById('title')
console.log(heading)
console.log(heading.id)
console.log(heading.textContent)

function changeText()
{
    heading.innerHTML = "THANK YOU"
}

let user = document.getElementById('username')
console.log(user)
console.log(user.id)
console.log(user.className)

let inputs = document.getElementsByClassName('input_control')
console.log(inputs)
console.log(inputs.length)
console.log(inputs[0].id)
console.log(inputs[1].id)



