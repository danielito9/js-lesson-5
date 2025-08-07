const h1 = document.querySelector("h1")
const plus = document.querySelector(".plus")
const minus = document.querySelector(".minus")
let number = 0
//2
const input = document.querySelector('input')
//3
const div = document.querySelector('div')

//1
const calculationPlus = function () {
    number++
    h1.innerText = number
    h1.style.color="green"
}

const calculationMinus = function () {
    if(number > 0){
        number--
        h1.innerText = number
        h1.style.color="red"
    }
}

plus.addEventListener("click",calculationPlus)
minus.addEventListener("click",calculationMinus)

//2
const changheColor = function (e){
    document.body.style.background = e.target.value
}

input.addEventListener('input',changheColor)

//3
div.addEventListener('mousemove', function(e){
    console.log(e)
})