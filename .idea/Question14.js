const obj = {
    name: "John",
    age: 30,
}

function getKey(User){
    return Object.keys(User);
}

console.log(getKey(obj));