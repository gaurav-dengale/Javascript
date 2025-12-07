// // Example of a for of JavaScript
// const array = [1, 2, 3, 4, 5];
// for (const element of array) {
//     console.log(element);
    
// }


const array2 = ['a', 'b', 'c', 'd', 'e'];
for (const key in array2) {
    console.log(key, array2[key]);
}


const map  = new Map();
map.set('name', 'John');
map.set('age', 30); 
map.set('city', 'New York');
for (const [k,v] of map) {
    console.log(k,`;-`,v)
    
}

//for in loop

const programmingLanguages = ["js", "python", "java", "c++"];

// for (const key in programmingLanguages) {
//     console.log(programmingLanguages[key]);
   
// }
console.log("Using forEach loop:");

programmingLanguages.forEach((element) => {
    console.log(element);
    
});


const programming = ["js", "python", "java", "c++"];
programming.forEach((element, index,arr) => {
 console.log(element, index, arr);
});



const languages =  [
    { name: 'JavaScript', year: 1995 },
    { name: 'Python', year: 1991 },
    { name: 'Java', year: 1995 },
    { name: 'C++', year: 1985 }
];

languages.forEach((language) => {
    console.log(language.name, language.year);
});

function adding(a, b) {
    return a + b;
}
console.log(adding(2, 3)); // Output: 5

