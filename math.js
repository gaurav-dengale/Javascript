// // console.log(Math.PI)
// const descriptor = Object.getOwnPropertyDescriptor(Math, 'PI')
// console.log(descriptor)
const chai = {
    name : 'chai',
    price : 200,
    isAvailable : true
}

//  console.log(Object.getOwnPropertyDescriptor(chai, 'name'));

for (let [key, value] of Object.entries(chai)) { 
    console.log(`${key} : ${value}`);
}
