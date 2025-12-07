    const books = [
    { title: 'Book A', author: 'Author A', year: 2001 },
    { title: 'Book B', author: 'Author B', year: 2005 },
    { title: 'Book C', author: 'Author A', year: 2010 },
    { title: 'Book D', author: 'Author D', year: 2005   },
    { title: 'Book E', author: 'Author  E', year: 2020 }
];  
const filterBook = books.filter((e)=>
    e.author === 'Author A'
);
console.log(filterBook);