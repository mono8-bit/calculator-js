
// function calculate(){
//     let input = document.getElementById("input").textContent;
//     let result = eval(input);
//     console.log(result)
// }
// calculate()

let div = document.getElementById("input");

function calculate(){
    let input = document.getElementById("input").textContent;
    let result = eval(input);
    div.textContent = result;
}

let delBtn = document.getElementById("n");
delBtn.addEventListener('click', () => {
    div.textContent = "";
})
let btn1 = document.getElementById("a");
btn1.addEventListener('click', () => {
    div.textContent += "1";
})
let btn2 = document.getElementById("b");
btn2.addEventListener('click', () => {
    div.textContent += "2";
})
let btn3 = document.getElementById("c");
btn3.addEventListener('click', () => {
    div.textContent += "3";
})
let btn4 = document.getElementById("e");
btn4.addEventListener('click', () => {
    div.textContent += "4";
})
let btn5 = document.getElementById("f");
btn5.addEventListener('click', () => {
    div.textContent += "5";
})
let btn6 = document.getElementById("g");
btn6.addEventListener('click', () => {
    div.textContent += "6";
})
let btn7 = document.getElementById("i");
btn7.addEventListener('click', () => {
    div.textContent += "7";
})
let btn8 = document.getElementById("j");
btn8.addEventListener('click', () => {
    div.textContent += "8";
})
let btn9 = document.getElementById("k");
btn9.addEventListener('click', () => {
    div.textContent += "9";
})
let btnMultyply = document.getElementById("l");
btnMultyply.addEventListener('click', () => {
    div.textContent += "*";
})
let btn0 = document.getElementById("m");
btn0.addEventListener('click', () => {
    div.textContent += "0";
})
let btnPlus = document.getElementById("d");
btnPlus.addEventListener('click', () => {
    div.textContent += "+";
})
let btnMinus = document.getElementById("h");
btnMinus.addEventListener('click', () => {
    div.textContent += "-";
})
let btnDivision = document.getElementById("p");
btnDivision.addEventListener('click', () =>{
    div.textContent +="/"
})
let btnEqual= document.getElementById("o");
btnEqual.addEventListener('click', () => {
    calculate()
})



// function calculate(){
//     let input = document.getElementById("input").value;
//     let result = eval(input);
//     input.value = result;
// }

// let delBt = document.getElementById("n");
// delBt.addEventListener('click', () => {
//     input.value = "";
// })
// let bt1 = document.getElementById("a");
// bt1.addEventListener('click', () => {
//     input.value += "1";
// })
// let bt2 = document.getElementById("b");
// bt2.addEventListener('click', () => {
//     input.value += "2";
// })
// let bt3 = document.getElementById("c");
// bt3.addEventListener('click', () => {
//     input.value += "3";
// })
// let bt4 = document.getElementById("e");
// bt4.addEventListener('click', () => {
//     input.value += "4";
// })
// let bt5 = document.getElementById("f");
// bt5.addEventListener('click', () => {
//     input.value += "5";
// })
// let bt6 = document.getElementById("g");
// bt6.addEventListener('click', () => {
//     input.value += "6";
// })
// let bt7 = document.getElementById("i");
// bt7.addEventListener('click', () => {
//     input.value += "7";
// })
// let bt8 = document.getElementById("j");
// bt8.addEventListener('click', () => {
//     input.value += "8";
// })
// let bt9 = document.getElementById("k");
// bt9.addEventListener('click', () => {
//     input.value += "9";
// })
// let btMultyply = document.getElementById("l");
// btMultyply.addEventListener('click', () => {
//     input.value += "*";
// })
// let btPlus = document.getElementById("d");
// btPlus.addEventListener('click', () => {
//     input.value += "+";
// })
// let btMinus = document.getElementById("h");
// btMinus.addEventListener('click', () => {
//     input.value += `-`;
// })
// let btDivision = document.getElementById("p");
// btDivision.addEventListener('click', () =>{
//     input.value +="/"
// })
// let btEqual= document.getElementById("o");
// btEqual.addEventListener('click', () => {
//     calculate()
// })
