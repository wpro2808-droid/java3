let num = Number(prompt("Введите число"))

if (num === 1) {
    alert("1 banana")
} else {
    alert(num + " bananas")
}

let num2 = Number(prompt("Введите число"));
let sum = 0

for (let i = 1; i <= num2; i++) {
    if (i % 2 === 0) {
        sum += i
    }
}

alert("Сумма четных чисел: " + sum)

let number = Number(prompt("Введите число"))
let power = Number(prompt("Введите степень"))
let result = 1;

for (let i = 0; i < power; i++) {
    result *= number
}

alert("Ответ: " + result)