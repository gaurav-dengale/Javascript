class User {
    constructor(username, gmail, pass) {
        this.username = username;
        this.gmail = gmail;
        this.pass = pass;
    }

    encryptPass() {
        return '*'.repeat(this.pass.length);
    }
}

const chai = new User("chai", "chai@gmail.com", "12345");
console.log(chai.encryptPass());