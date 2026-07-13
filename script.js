// VARIABLES
// Declara una variable var "numeroUno" y asígnale un valor numérico
var numeroUno = 2;
// Declara una variable let "texto" y asígnale una cadena de texto
let texto = 'Hola';
// Cambia el valor de la variable "numeroUno" por otro número
numeroUno = 55;
// Declara una variable const "array" y asígnale un array de números y cadena de texto
const array = [3, 5, 'azul'];
// Crea una variable let "numeroDos" y asígnale otro número
let numeroDos = 10;

// OPERADORES
// Suma la variable "numeroUno" a "numeroDos" y saca el resultado por consola
console.log(numeroUno + numeroDos);
// Multiplica la variable "numeroUno" a "numeroDos" y saca el resultado por consola
console.log(numeroUno * numeroDos);
// Resta la variable "numeroUno" a "numeroDos" y saca el resultado por consola
console.log(numeroUno - numeroDos);
// Divide la variable "numeroUno" a "numeroDos" y saca el resultado por consola
console.log(numeroUno / numeroDos);
// Eleva al cubo la variable "numeroUno" saca el resultado por consola
console.log(numeroDos ** 3);
// Obtén el resto de la variable "numeroUno" entre "numeroDos" y saca el resultado por consola
console.log(numeroUno % numeroDos);

//BUCLES
// Crea una variable con un array que se llame "numeros" y añade números dentro.
const numeros = [2, 4, 6, 8, 10, 8, 8, 8, 8, 2];
// Calcula la suma de todos los números del array llamado "numeros". Saca el resultado en un console.log()
let sumaNumeros = 0;
for (let i = 0; i < numeros.length; i++) {
  sumaNumeros += numeros[i];
}
console.log(sumaNumeros);
// Consigue el número más alto del array llamado "numeros". Saca el resultado en un console.log()
let numeroMayor = 0;
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > numeroMayor) {
    numeroMayor = numeros[i];
  }
}
console.log(numeroMayor);
// Recorre el array llamado "numeros" y haz lo siguiente:
// A cada uno de los números suma 1 si ese número es mayor o igual a 5. Si es menor que 5 resta 1.
// Saca el resultado uno a uno en un console.log(), donde diga lo que ha hecho. Por ejemplo si ha sumado 1 a 6 debería aparecer: "ELEMENTO ITERADO" es mayor a 5. El resultado es "ELEMENTO ITERADO + 1".
// PISTA: Si necesitas controlar que se cumpla esa condición (mayor o igual a 5) necesitarás usar un condicional. Por ejemplo: if(numero[i] >= 5) { numero[i] + 1 } else { numero[i] - 1 }
/*for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] >= 5) {
    console.log(
      `${numeros[i]} es mayor a 5. El resultado es ${numeros[i] + 1}`
    );
    numeros[i] += 1;
  } else {
    console.log(
      `${numeros[i]} es menor a 5. El resultado es ${numeros[i] - 1}`
    );
    numeros[i] -= 1;
  }
}*/
// Cuenta cuantos elementos hay en el array. Saca el resultado en un console.log()
let elementos = 0;
for (let i = 0; i < numeros.length; i++) {
  elementos += 1;
}
console.log(elementos);
// Cuenta cuantas veces se repiten las palabras. Saca el resultado en un console.log()
let repeticiones = 0;
for (let i = 0; i < numeros.length; i++) {
  for (let j = 0; j < numeros.length; j++) {
    if (i !== j) {
      if (numeros[i] == numeros[j]) {
        console.log(numeros[i], numeros[j]);
        repeticiones += 1;
        break;
      }
    }
  }
}
console.log(repeticiones);
