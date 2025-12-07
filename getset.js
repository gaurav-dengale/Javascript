class user {
    constructor(name, age) {
        this._name = name;
        this._age = age;
    }
    get name() {
        return `${this._name}xyz`;
    }
    set name(value) {
        this._name = value;
    }
    get age() {
        return `${this._age}abc`;
    }
    set age(value) { 
        this._age = value;
    }
}

const user1 = new user('John', 25);
console.log(user1.name);
console.log(user1.age);