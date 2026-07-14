const person = { name: 'John', age: 25 };

const { name, age } = person;

function x() {
    return name + ' is ' + age + ' years old';
}

console.log(x());