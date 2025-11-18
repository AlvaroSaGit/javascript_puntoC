// 1. Saludo personalizado

// Se solicita el nombre y edad
let nombre = prompt("Ingrese el nombre");
let edad = parseInt(prompt("Ingrese su edad"));

alert("Hola " + nombre + " Su edad " + edad);

// 2. Area de un rectangulo

// Se solicita base y altura
let base =parseFloat(prompt("Ingrese la base del rectangulo"));
let altura = parseFloat(prompt("Ingrese la altura del rectangulo"));

let area = base * altura;

alert("El area del rectangulo es: " + area);

// 3. Promedio de tres notas

// Se solicita las 3 notas
let nota1 = parseFloat(prompt("Ingrese la primera nota"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota"));

let promedio = (nota1 + nota2 + nota3) / 3;

alert("El promedio de las 3 notas es de: "+promedio);

// 4. Conversion de monedas

// Se solicita los pesos colombianos
let pesos_colombianos = parseInt(prompt("Ingrese los pesos colombianos"));

let dolares = pesos_colombianos / 4000;

alert("Pesos colombianos " + pesos_colombianos + "\nDolares " + dolares);

// 5. Conversion de temperatura

// Se solicita la temperatura en celsius
let temp_celsius = parseFloat(prompt("Temperatura Celsius"));

let temp_fahrenheit = (temp_celsius * 9 / 5) + 32;

alert("La temperatura a fahrenheit es " + temp_fahrenheit);

// 6. Calcular perimetro de un cuadrado

// Se solicita el lado del cuadrado
let lado_cuadrado = parseFloat(prompt("Ingrese el lado del cuadrado"));

let perimetro = lado_cuadrado * 4;

alert("El perimetro del cuadrado es "+perimetro);

// 7. Calcular el doble y el triple

// Se solicita el numero para aplicar el doble y el triple
let numero = parseInt(prompt("Ingrese el numero"));

let doble = numero * 2;

let triple = numero * 3;

alert("El doble es " + doble + "\nEl triple es " + triple);