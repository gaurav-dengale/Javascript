const promise = new Promise(function (resolve,reject){
    setTimeout(() => {
        console.log('hello');
         resolve();
        
    }, 1000);
    
})

promise.then(function () {
    console.log('promise 1 done');
    
    
})

 new Promise(function (resolve,reject){
    setTimeout(() => {
        console.log('hello 2');
         resolve();
        
    }, 1000);
    
})

.then(function () {
    console.log('promise 2 done');
    
    
})

const promise3 = new Promise(function (resolve,reject){
    setTimeout(() => {
         const value = false;
         if (!value){
            resolve({username:'javascript ', pass :'123'});
        }else{
            reject('ERROR : unexpected 414')

        }
        
    }, 1000);
    
})

promise3.then(function (e) {
     return e.username;
    

    
    
}).then((e) => console.log(e))
.catch(function(error){
    console.log(error)
});


 fetch('https://api.github.com/users/hiteshchoudhary')
 .then((response) => response.json())
 .then((data) => console.log(data))
 .catch((error) => console.log(error))



 fetch('https://api.github.com/users/google') // fetch returns a promise
    .then(response => {
        // This runs when the promise is fulfilled
        console.log("Promise fulfilled!");
        return response.json(); // .json() also returns a promise!
    })
    .then(data => {
        // This runs when the response.json() promise is fulfilled
        console.log(data);
    })
    .catch(error => {
        // This runs if ANY promise in the chain is rejected
        console.error("Promise rejected:", error);
    })
    .finally(() => {
        // This runs regardless of success or failure
        console.log("Operation finished.");
    });