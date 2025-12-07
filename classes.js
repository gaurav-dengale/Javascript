class User {
    constructor(username){
        this.username = username;
    }
    logMe(){
        console.log(`You are logged in as ${this.username}`);
    }
}

class Admin extends User{
    constructor(username, email, pass){
        super(username);
        this.email = email;
        this.pass = pass;  
    }
    addCourse(){
        console.log(`You are added a new course${this.username}`);
    }
}

const obj =  new Admin("Chai", "chai@example.com", "password123");
obj.logMe();
obj.addCourse();
