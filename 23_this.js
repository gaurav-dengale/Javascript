// const user = {
//     name: "gaurav",
//     age: 21,
    
//     welcome: function() {
//         console.log(`Welcome ${this.name}`);
        
//     }

// }

// user.welcome();




//how to decreare a function through the arrow function syntax

const chai = () => {
    name : "chai";
    console.log(`Welcome to ${this.name}`);
}

chai(); // This will not work as expected because 'this' does not refer to the user object in arrow functions.

/**
 * An empty object created using the Object constructor.
 * @type {Object}
 * @note This object is currently empty and can be used to store properties dynamically.
 */
let myname = new  Object("Gaurav");
console.log(myname);

console.log(new Date().toISOString()); // Returns the current date and time in ISO 8601 format (e.g., "2024-06-24T12:34:56.789Z").
console.log(typeof Date())