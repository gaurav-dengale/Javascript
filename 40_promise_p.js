fetch('https://api.github.com/users/google') // fetch returns a promise
    .then(response => {
        // This runs when the promise is fulfilled
        console.log("Promise fulfilled!");
        return response.json();
    })
    .then(data =>{
        console.log(data);
    })
    .catch(error =>{
        
        console.error("error occured",error);
    })
    .finally(() =>{
        console.log("function finished");
    });