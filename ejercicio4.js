
// EJERCICIO 4 - PARTE 1:


const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

console.log("--- Ejercicio 1 ---");
console.log(findArrayIndex(mainCharacters, "Han Solo")); // 2
console.log(findArrayIndex(mainCharacters, "Rey"));      // 4
console.log(findArrayIndex(mainCharacters, "Yoda"));     // -1



// EJERCICIO 4 - PARTE 2: 


function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

console.log("\n--- Ejercicio2 --");
console.log("Eliminando a Han Solo:", removeItem([...mainCharacters], "Han Solo"));
console.log("Eliminando a Rey:", removeItem([...mainCharacters], "Rey"));
console.log("Intentando eliminar a Yoda:", removeItem([...mainCharacters], "Yoda"));