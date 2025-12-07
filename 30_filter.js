const numb = [1, 2, 3, 4, 5];
const filteredNumb = numb.filter((num) => num > 2);
console.log(filteredNumb); // Output: [3, 4, 5]

const newnum = [];
numb.forEach(function(num) {
    if (num > 2) {
        newnum.push(num);
    }
});
console.log(newnum); // Output: [3, 4, 5]



const books = [
    { title: 'Book A', author: 'Author A', year: 2001 },
    { title: 'Book B', author: 'Author B', year: 2005 },
    { title: 'Book C', author: 'Author A', year: 2010 },
    { title: 'Book D', author: 'Author D', year: 2015   },
    { title: 'Book E', author: 'Author  E', year: 2020 }
];  

    const filteredBooks = books.filter((b) => b.author === 'Author A');
console.log(filteredBooks);

books.forEach( (boo) => {
    {
        console.log(boo);
    }
})

// Reduce function 

const numbers = [1, 2, 3, 4, 5];
let initialValue = 10;
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 1);
console.log(sum); // Output: 15


// Using reduce to sum an array of numbers

const courses = [
    { name : 'JavaScript', price: 100 },    
    { name : 'Python', price: 150 },
    { name : 'Java', price: 200 }                  
];
const totalPrice = courses.reduce((accumulator, course) => accumulator + course.price, 0);
console.log(totalPrice); // Output: 450