let num1 = Number(prompt("Escribe el primer número"))

if (Number.isNaN(num1)) {
  console.log("No ingresaste un número válido");
}

let num2 = Number(prompt("Escribe el segundo número"))

if (Number.isNaN(num2)) {
  console.log("No ingresaste un número válido");
}

let num3 = Number(prompt("Escribe el tercer número"))

if (Number.isNaN(num3)) {
  console.log("No ingresaste un número válido");
}

if (num1 === num2 && num2 === num3){
    console.log("Todos los números son iguales");    
}

let numerosMayor = [num1, num2, num3]

numerosMayor.sort(function(a, b) {
    return b - a
})

let numerosMenor = [num1, num2, num3]

numerosMenor.sort(function(a, b) {
    return a - b
})

console.log(numerosMayor);
console.log(numerosMenor);
