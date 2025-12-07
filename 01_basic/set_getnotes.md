<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# give me notes for  this :

function User(email, password){
this._email = email;
this._password = password
Object.defineProperty(this, 'email', {
get: function(){
return this._email.toUpperCase()
},
set: function(value){
this._email = value
}
})
Object.defineProperty(this, 'password', {
get: function(){
return this._password.toUpperCase()
},
set: function(value){
this._password = value
}
})
}
const chai = new User("chai@chai.com", "chai")
console.log(chai.email);

This code demonstrates how to create a **JavaScript constructor function** for a User, initialize its internal properties, and use **getters and setters** with `Object.defineProperty` for controlled property access and modification.

## Constructor Function

- The `User` function is a constructor that initializes user credentials (email, password) as internal properties prefixed with underscore: `_email`, `_password`.
- It receives two arguments: `email` and `password`, and assigns them to the respective internal properties.


## Object.defineProperty

- `Object.defineProperty` is used to define custom **getter** and **setter** methods for the `email` and `password` properties.
- The **getter** for `email` returns the value of `_email` converted to uppercase using `.toUpperCase()`.
- The **setter** for `email` allows updating `_email` directly by assigning a new value.
- The **getter** for `password` functions similarly, returning the uppercase version of `_password`; its setter allows updates.


## Accessing Properties

- When accessing `chai.email`, it uses the **getter**, returning the uppercase form of the stored email (e.g., `"CHAI@CHAI.COM"`).
- Property values are always presented in uppercase due to the getter logic.


## Key Concepts Demonstrated

- **Encapsulation**: Internal data is stored in variables prefixed with an underscore, and only exposed/modified through defined accessors.
- **Getters and Setters**: Enables custom logic when accessing or updating properties, such as formatting or validation.
- **Object.defineProperty**: Allows precise control of property behavior beyond standard object field assignment.
- **Constructor Functions**: Fundamental way to create reusable object templates prior to ES6 classes in JavaScript.


## Example Output

- The last line, `console.log(chai.email);`, prints `"CHAI@CHAI.COM"` to the console.

***

These notes cover the purpose and mechanisms used in the sample code, focusing on how property access and mutation are customized using **getters and setters** in JavaScript.

