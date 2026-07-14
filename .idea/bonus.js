function createCounter(init){

    let current = init;

    function increment() {
        return ++current;
    }

    function reset() {
        current = init;
        return current;
    }

    function decrement() {
        return --current;
    }

    return {
        increment,
        decrement,
        reset
    };
}

const counter= createCounter(5);

console.log(counter.increment());
console.log(counter.reset());
console.log(counter.decrement());